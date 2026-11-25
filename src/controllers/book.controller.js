import {getAllBooks} from "../services/book.service.js";
import { validateBookCreation } from '../validators/book.validator.js';
import { createBookForMember } from '../services/book.service.js';

// Consultations de tous les livres
export async function getBooks(req, res) {
    try {
        const books = await getAllBooks();
        res.json({books});
    } catch (error) {
        res.status(500).json({error: 'Internal server error'});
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