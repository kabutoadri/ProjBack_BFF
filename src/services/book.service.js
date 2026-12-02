import { db_books } from '../models/book.model.js';
import { normalizeText } from '../utils/normalizeText.js';

// =========================================
// US-08 - AJOUT D'UN LIVRE
// =========================================

export async function createBookForMember(
    memberId,
    bookData,
    confirmSimilar = false
) {

    const normalizedTitle = normalizeText(bookData.title);
    const normalizedGenre = normalizeText(bookData.genre);
    const normalizedAuthor = normalizeText(bookData.author || '');

    // Rechercher les titres similaires
    const candidates = await db_books.findPotentialDuplicates(
        bookData.title
    );

    // Vérification des doublons exacts
    const exactDuplicate = candidates.find(book => {

        return (
            normalizeText(book.title) === normalizedTitle &&
            normalizeText(book.genre) === normalizedGenre
        );
    });

    if (exactDuplicate) {
        const error = new Error(
            'Ce livre existe déjà dans le catalogue.'
        );

        error.code = 'BOOK_ALREADY_EXISTS';
        error.details = exactDuplicate;

        throw error;
    }

    // Recherche des doublons potentiels
    const possibleDuplicates = candidates.filter(book => {

        const existingTitle = normalizeText(book.title);
        const existingGenre = normalizeText(book.genre);
        const existingAuthor = normalizeText(book.author || '');

        // Même genre obligatoire
        if (existingGenre !== normalizedGenre) {
            return false;
        }

        // Si les deux auteurs sont renseignés,
        // ils doivent être identiques pour proposer une correspondance.
        if (
            normalizedAuthor &&
            existingAuthor &&
            normalizedAuthor !== existingAuthor
        ) {
            return false;
        }

        // Recherche de titres partiels similaires
        return (
            existingTitle.includes(normalizedTitle) ||
            normalizedTitle.includes(existingTitle)
        );
    });

    // Demander une confirmation pour les correspondances potentielles
    if (possibleDuplicates.length > 0 && !confirmSimilar) {

        const error = new Error(
            'Des livres similaires existent déjà dans le catalogue.'
        );

        error.code = 'POSSIBLE_DUPLICATES';

        error.details = possibleDuplicates.map(book => ({
            id: book.id,
            title: book.title,
            genre: book.genre,
            author: book.author
        }));

        throw error;
    }

    // Création du livre et de son association
    try {

        return await db_books.createBookWithMember(
            memberId,
            bookData
        );

    } catch (error) {

        // La contrainte UNIQUE(title, genre) reste
        // la dernière protection contre les doublons exacts.
        if (error.code === 'ER_DUP_ENTRY') {
            const duplicateError = new Error(
                'Ce livre existe déjà dans le catalogue.'
            );

            duplicateError.code = 'BOOK_ALREADY_EXISTS';

            throw duplicateError;
        }

        throw error;
    }
}

// US-09 – Consulter tous les livres
export async function getAllBooks() {
    return await db_books.getAllBooks();
}


// =========================================
// US-10 - CONSULTER LES DETAILS D'UN LIVRE
// =========================================

export async function getBookDetails(bookId) {
    return await db_books.getBookById(bookId);
}

// =========================================
// US-11 - SUPPRIMER UN LIVRE
// =========================================

export async function deleteBook(bookId) {
    return await db_books.deleteBookById(bookId);
}