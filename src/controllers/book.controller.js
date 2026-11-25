import {getAllBooks} from "../services/book.service.js";

// Consultations de tous les livres
export async function getBooks(req, res) {
    try{
        const books = await getAllBooks();
        res.json({ books });

    } catch (error) {
        res.status(500).json({ error: 'Internal server error' });
    }
}