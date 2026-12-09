import {getAllBooks, getBookDetails, createBookForMember, deleteBook } from '../services/book.service.js';
import { validateBookCreation } from '../validators/book.validator.js';

// Consultations de tous les livres
export async function getBooks(req, res) {
    try {
        const books = await getAllBooks();
        res.json({books});
    } catch (error) {
        res.status(500).json({error: 'Une erreur interne est survenue.'});
    }
}

// =========================================
// US-08 - AJOUT D'UN LIVRE
// =========================================

export async function createBook(req, res) {

    try {

        // Identifiant du membre récupéré depuis le JWT
        const memberId = req.user?.id;

        if (!memberId) {
            return res.status(401).json({
                error: 'Authentification requise.'
            });
        }

        // Validation des données reçues
        const validation = validateBookCreation(req.body);

        if (!validation.valid) {
            return res.status(400).json({
                error: 'Données invalides.',
                details: validation.errors
            });
        }

        // Création du livre
        const newBook = await createBookForMember(
            memberId,
            validation.values,
            validation.confirmSimilar
        );

        return res.status(201).json({
            message: 'Livre ajouté avec succès.',
            book: newBook
        });

    } catch (error) {

        console.error('Erreur ajout livre:', error);

        // Doublon exact
        if (error.code === 'BOOK_ALREADY_EXISTS') {
            return res.status(409).json({
                code: error.code,
                error: error.message,
                existingBook: error.details
            });
        }

        // Doublon potentiel
        if (error.code === 'POSSIBLE_DUPLICATES') {
            return res.status(409).json({
                code: error.code,
                error: error.message,
                possibleDuplicates: error.details
            });
        }

        // Autre conflit de base de données
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                error: 'Un livre avec ces informations existe déjà.'
            });
        }

        return res.status(500).json({
            error: 'Une erreur interne est survenue.'
        });
    }
}


// =========================================
// US-10 - CONSULTER LES DETAILS D'UN LIVRE
// =========================================

export async function getBookById(req, res) {

    try {

        // Récupération de l'identifiant dans l'URL
        const bookId = Number(req.params.id);

        // Vérification de l'identifiant
        if (!Number.isSafeInteger(bookId) || bookId <= 0) {
            return res.status(400).json({
                error: 'Identifiant du livre invalide.'
            });
        }

        // Recherche du livre
        const book = await getBookDetails(bookId);

        // Vérification de l'existence du livre
        if (!book) {
            return res.status(404).json({
                error: 'Livre introuvable.'
            });
        }

        return res.status(200).json({
            book
        });

    } catch (error) {

        console.error('Erreur consultation du livre:', error);

        return res.status(500).json({
            error: 'Une erreur interne est survenue.'
        });
    }
}

// =========================================
// US-11 - SUPPRIMER UN LIVRE
// =========================================

export async function deleteBookById(req, res) {
    try {

        // Récupération de l'identifiant dans l'URL
        const bookId = Number(req.params.id);

        // Identifiant du membre connecté
        const memberId = req.user.id;

        // Vérification de l'identifiant
        if (!Number.isSafeInteger(bookId) || bookId <= 0) {
            return res.status(400).json({
                error: 'Identifiant du livre invalide.'
            });
        }

        // Vérification que le livre éxiste
        const book = await getBookDetails(bookId);

        if (!book) {
            return res.status(404).json({
                error: 'Livre introuvable.'
            })
        }

        // Vérification que le membre est propriétaire du livre à supprimer
        if (book.addedById !== memberId) {
            return res.status(403).json({
                error: 'Vous n\'êtes pas propriétaire de ce livre.'
            });
        }

        let deletedBook = await deleteBook(bookId);
        if (deletedBook.success) {
            res.json({ message: 'Livre supprimé' });
        }

    }catch (error) {
        return res.status(500).json({
            error: 'Une erreur interne est survenue.'
        });
    }
}