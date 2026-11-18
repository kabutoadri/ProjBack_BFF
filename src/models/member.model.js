
import bcrypt from 'bcrypt';
import { pool } from '../config/database.js';

const db_members = {

    // =========================================
    // AUTHENTIFICATION ET INSCRIPTION
    // =========================================

    // Création d'un membre
    createMember: async (firstname, lastname, email, password) => {
        const hashPwd = await bcrypt.hash(password, 10);

        const [result] = await pool.execute(
            `INSERT INTO members
            (firstname, lastname, email, password)
            VALUES (?, ?, ?, ?)`,
            [firstname, lastname, email, hashPwd]
        );

        return {
            id: result.insertId,
            firstname,
            lastname,
            email
        };
    },

    // Récupération d'un membre par son adresse e-mail
    getMemberByEmail: async (email) => {
        const [rows] = await pool.execute(
            'SELECT * FROM members WHERE email = ?',
            [email]
        );

        return rows[0] || null;
    },

    // =========================================
    // GESTION DU PROFIL (US-05 / US-06)
    // =========================================

    // Récupération d'un membre par son identifiant
    findById: async (id) => {
        const [rows] = await pool.execute(
            `SELECT id, firstname, lastname, email
             FROM members
             WHERE id = ?`,
            [id]
        );

        return rows[0] || null;
    },

    // Vérification de l'utilisation d'une adresse e-mail
    emailExists: async (email, memberId) => {
        const [rows] = await pool.execute(
            `SELECT id
             FROM members
             WHERE email = ? AND id != ?
             LIMIT 1`,
            [email, memberId]
        );

        return rows.length > 0;
    },

    // Modification des informations d'un membre
    updateProfile: async (id, data) => {

        // Liste blanche des colonnes modifiables
        const allowedColumns = {
            firstname: 'firstname',
            lastname: 'lastname',
            email: 'email',
            password: 'password'
        };

        const fields = Object.entries(data)
            .filter(([key]) => Object.hasOwn(allowedColumns, key));

        if (fields.length === 0) {
            return false;
        }

        const setClause = fields
            .map(([key]) => `${allowedColumns[key]} = ?`)
            .join(', ');

        const values = fields.map(([, value]) => value);

        const [result] = await pool.execute(
            `UPDATE members SET ${setClause} WHERE id = ?`,
            [...values, id]
        );

        return result.affectedRows > 0;
    }
};

export { db_members };
