import express from 'express';
import {getBooks, getBookById, createBook, deleteBookById } from '../controllers/book.controller.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';


// Router des livres
const booksRouter = express.Router();

/**
 * @openapi
 * /api/books:
 *   post:
 *     tags:
 *       - Books
 *     summary: Ajouter un livre au catalogue.
 *     description: Permet à un membre authentifié d'ajouter un livre au catalogue familial.
 *                  Le membre créateur est associé automatiquement au livre. Les titres
 *                  potentiellement similaires sont signalés afin de limiter les doublons.
 *     requestBody:
 *       required: true
 *     content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/BookCreation"
 *           examples:
 *             title: Le Petit Prince
 *             genre: Conte
 *             author: Antoine de Saint-Exupéry
 *             editor: Gallimard
 *             publication: 1943
 *     responses:
 *       200:
 *         description: Livre ajouté avec succès et associé au membre connecté.
 *         content:
 *             application/json:
 *                 example:
 *                   message: Livre ajouté avec succès.
 *                   book:
 *                     id: 1
 *                     title: Le Petit Prince
 *                     genre: Conte
 *                     author: Antoine de Saint-Exupéry
 *                     editor: Gallimard
 *                     publication: 1943
 *       400:
 *         description: Données invalides, champ obligatoire manquant ou type incorrect.
 *       401:
 *         description: Authentification requise ou token invalide ou expiré.
 *       409:
 *         description: Le livre existe déjà dans le catalogue ou des livres similaires ont
 *                      été détectés. En cas de correspondance potentielle, la réponse
 *                      contient la liste des livres à examiner. Une confirmation peut être
 *                      envoyée avec confirmSimilar lors d'une nouvelle tentative.
 *       500:
 *         description: Une erreur interne est survenue.
 */

// =========================================
// US-08 - AJOUTER UN LIVRE
// =========================================
booksRouter.post('/', authenticateToken, createBook);

/**
 * @openapi
 * /api/books:
 *   get:
 *     tags:
 *       - Books
 *     summary: retourne la liste de tous les livres.
 *     description: Permet à un membre authentifié de consulter tous les livres du catalogue avec les informations de leur propriétaire.
 *     responses:
 *       200:
 *         description: Liste des livres récupérée avec succès.
 *         content:
 *             application/json:
 *                 example:
 *                     books:
 *                       - id: 2
 *                         title: Harry Potter à l'école des sorciers
 *                         genre: Fantasy
 *                         author: J.K. Rowling
 *                         editor: Bloomsbury
 *                         publication: 1997
 *                         addedById: 2
 *                         firstname: Adriano
 *                         lastname: Alves Morais
 *                       - id: 3
 *                         title: Le Hobbit
 *                         genre: Fantasy
 *                         author: J. R. R. Tolkien
 *                         editor: Houghton Mifflin Harcourt
 *                         publication: 1937
 *                         addedById: 3
 *                         firstname: Marc
 *                         lastname: Schilter
 *       401:
 *         description: Authentification requise ou token invalide ou expiré.
 *       500:
 *         description: Une erreur interne est survenue.
 */

// =========================================
// US-09 CONSULTER TOUT LES LIVRES
// =========================================
booksRouter.get('/', authenticateToken, getBooks);

/**
 * @openapi
 * /api/books/{id}:
 *   get:
 *     tags:
 *       - Books
 *     summary: retourne les détails d'un livre.
 *     description: Permet à un membre authentifié de consulter les informations d'un livre ainsi que celles du membre qui l'a ajouté.
 *     parameters:
 *       - in: path
 *         name: id
 *         description: ID du livre recherché.
 *         required: true
 *         schema:
 *           type: integer
 *         example: 2
 *     responses:
 *       200:
 *         description: Livre récupéré avec succès.
 *         content:
 *             application/json:
 *                 example:
 *                   id: 2
 *                   title: Harry Potter à l'école des sorciers
 *                   genre: Fantasy
 *                   author: J.K. Rowling
 *                   editor: Bloomsbury
 *                   publication: 1997
 *                   addedById: 2
 *                   firstname: Adriano
 *                   lastname: Alves Morais
 *       400:
 *         description: Identifiant du livre invalide.
 *       401:
 *         description: Authentification requise ou token invalide.
 *       404:
 *         description: Livre introuvable.
 *       500:
 *         description: Une erreur interne est survenue.
 */

// =========================================
// US-10 - CONSULTER LES DETAILS D'UN LIVRE
// =========================================
booksRouter.get('/:id', authenticateToken, getBookById);

/**
 * @openapi
 * /api/books/{id}:
 *   delete:
 *     tags:
 *       - Books
 *     summary: Suppression d'un livre.
 *     description: Supprime un livre avec son ID. Seul le propriétaire peu supprimer son livre.
 *     parameters:
 *       - in: path
 *         name: id
 *         description: ID du livre à supprimer.
 *         required: true
 *         schema:
 *           type: integer
 *         example: 2
 *     responses:
 *       200:
 *         description: Livre supprimé.
 *         content:
 *             application/json:
 *                 example:
 *                   message: Livre supprimé
 *       400:
 *         description: Identifiant du livre invalide.
 *       401:
 *         description: Authentification requise ou token invalide.
 *       403:
 *         description: Vous n'êtes pas propriétaire de ce livre.
 *       404:
 *         description: Livre introuvable.
 *       500:
 *         description: Une erreur interne est survenue.
 */

// =========================================
// US-11 - SUPPRIMER UN LIVRE
// =========================================

booksRouter.delete('/:id', authenticateToken, deleteBookById);

export default booksRouter;