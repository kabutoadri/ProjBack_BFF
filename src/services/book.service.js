import { db_books } from '../models/book.model.js';

// =========================================
// US-09 – Consulter tous les livres
// =========================================

export async function getAllBooks() {
    return await db_books.getAllBooks();
}