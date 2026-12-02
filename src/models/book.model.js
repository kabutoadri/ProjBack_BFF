
import { pool } from '../config/database.js';

const db_books = {

        // Récupération d'un membre par son adresse e-mail
    getAllBooks: async () => {
        const [rows] = await pool.execute(`
            SELECT
                books.*, members.id AS addedById, members.firstname, members.lastname
            FROM books
            LEFT JOIN members_has_books
                ON books.id = members_has_books.book_id
            LEFT JOIN members
                ON members_has_books.member_id = members.id
            `);
            return rows;
    },
 

 // =========================================
// US-10 - CONSULTER LES DETAILS D'UN LIVRE
// =========================================

    // Récupération d'un livre par son identifiant
    getBookById: async (bookId) => {

        const [rows] = await pool.execute(`
            SELECT
                books.*,
                members.id AS addedById,
                members.firstname,
                members.lastname
            FROM books
            LEFT JOIN members_has_books
                ON books.id = members_has_books.book_id
            LEFT JOIN members
                ON members_has_books.member_id = members.id
            WHERE books.id = ?
        `, [bookId]);

        return rows[0] || null;
    },
            // Recherche des livres ayant un titre similaire
    findPotentialDuplicates: async (title) => {

        const [rows] = await pool.execute(
            `SELECT id, title, genre, author, editor, publication
             FROM Books
             WHERE title LIKE CONCAT('%', ?, '%')
                OR ? LIKE CONCAT('%', title, '%')
             ORDER BY title
             LIMIT 20`,
            [title, title]
        );

        return rows;
    },

    // Création d'un livre et de son association avec un membre
    createBookWithMember: async (memberId, book) => {

        const connection = await pool.getConnection();
        let transactionStarted = false;

        try {
            // Début de la transaction
            await connection.beginTransaction();
            transactionStarted = true;

            // Insertion du livre dans le catalogue
            const [result] = await connection.execute(
                `INSERT INTO Books
                (title, genre, author, editor, publication)
                VALUES (?, ?, ?, ?, ?)`,
                [
                    book.title,
                    book.genre,
                    book.author,
                    book.editor,
                    book.publication
                ]
            );

            const bookId = result.insertId;

            // Création de l'association avec le membre
            await connection.execute(
                `INSERT INTO Members_has_Books
                (member_id, book_id)
                VALUES (?, ?)`,
                [memberId, bookId]
            );

            // Validation de la transaction
            await connection.commit();
            transactionStarted = false;

            return {
                id: bookId,
                ...book
            };

        } catch (error) {

            // Annulation de la transaction en cas d'erreur
            if (transactionStarted) {
                await connection.rollback();
            }

            throw error;

        } finally {
            // Libération de la connexion
            connection.release();
        }
    },

    // Suppression d'un livre
    // Suppression d'un livre disponible
    deleteBookById: async (id) => {

        const connection = await pool.getConnection();

        try {

            // Début de la transaction
            await connection.beginTransaction();

            // Suppression des associations entre le livre et les membres
            await connection.execute(
                'DELETE FROM members_has_books WHERE book_id = ?',
                [id]
            );

            // Suppression du livre
            const [result] = await connection.execute(
                'DELETE FROM books WHERE id = ?',
                [id]
            );

            // Validation de la transaction
            await connection.commit();

            return {
                success: result.affectedRows > 0
            };

        } catch (error) {

            // Annulation de la transaction en cas d'erreur
            await connection.rollback();

            throw error;

        } finally {

            // Libération de la connexion
            connection.release();
        }
    }
};

export { db_books };
