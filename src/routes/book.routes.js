import express from 'express';
import {getBooks, getBookById, createBook, deleteBookById } from '../controllers/book.controller.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';


// Router des livres
const booksRouter = express.Router();

// =========================================
// US-09 CONSULTER TOUT LES LIVRES
// =========================================

booksRouter.get('/', authenticateToken, getBooks);


// =========================================
// US-10 - CONSULTER LES DETAILS D'UN LIVRE
// =========================================

booksRouter.get('/:id', authenticateToken, getBookById);

// =========================================
// US-08 - AJOUTER UN LIVRE
// =========================================
booksRouter.post('/', authenticateToken, createBook);

// =========================================
// US-11 - SUPPRIMER UN LIVRE
// =========================================

booksRouter.delete('/:id', authenticateToken, deleteBookById);

export default booksRouter;