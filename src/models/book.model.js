import { pool } from '../config/database.js';

const db_books = {
    // Récupération d'un membre par son adresse e-mail
    getAllBooks: async () => {
        const [rows] = await pool.execute(`
            SELECT books.*, members_has_books.member_id
            FROM books
            INNER JOIN members_has_books
            ON books.id = members_has_books.book_id
            `);

        return rows;
    },
}

export { db_books };