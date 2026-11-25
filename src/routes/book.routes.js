import express from 'express';
import {authenticateToken} from "../middlewares/auth.middleware.js";
import {getBooks} from "../controllers/book.controller.js";

import { createBook } from '../controllers/book.controller.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';


// Router des livres
const booksRouter = express.Router();

// =========================================
// CONSULTER TOUT LES LIVRES
// =========================================

booksRouter.get('/', authenticateToken, getBooks);

// US-08 - AJOUTER UN LIVRE
booksRouter.post('/', authenticateToken, createBook);

export default booksRouter;