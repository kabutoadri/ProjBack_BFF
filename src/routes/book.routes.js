
import express from 'express';

import { createBook } from '../controllers/book.controller.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';


// Router des livres
const booksRouter = express.Router();

// =========================================
// US-08 - AJOUTER UN LIVRE
// =========================================

booksRouter.post('/', authenticateToken, createBook);

export default booksRouter;
