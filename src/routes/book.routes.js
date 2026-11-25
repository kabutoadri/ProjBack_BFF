
import express from 'express';

import { createBook } from '../controllers/book.controller.js';
//import { authenticateToken } from '../middlewares/auth.middleware.js';
import {authenticateToken} from '../routes/member.routes.js'

// Router des livres
const booksRouter = express.Router();

// =========================================
// US-08 - AJOUTER UN LIVRE
// =========================================

booksRouter.post('/', authenticateToken, createBook);

export default booksRouter;
