import express from 'express';
import {authenticateToken} from "../middlewares/auth.middleware.js";
import {getBooks} from "../controllers/book.controller.js";

// Router des livres
const booksRouter = express.Router();

// =========================================
// CONSULTER TOUT LES LIVRES
// =========================================

booksRouter.get('/', authenticateToken, getBooks);

export default booksRouter;