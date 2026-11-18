
import bcrypt from 'bcrypt';
import { pool } from '../config/database.js';

const db_members = {

    // =========================================
    // INSCRIPTION ET AUTHENTIFICATION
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
    // CONSULTATION ET MODIFICATION DU PROFIL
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
    },
    
    // Suppression du compte et de ses associations
    deleteMemberAccount: async (id) => {

        // Récupération d'une connexion pour la transaction
        const connection = await pool.getConnection();

        try {
            // Début de la transaction
            await connection.beginTransaction();

            // Vérifier que le membre existe et verrouiller sa ligne
            const [members] = await connection.execute(
                'SELECT id FROM members WHERE id = ? FOR UPDATE',
                [id]
            );

            // Aucun membre trouvé
            if (members.length === 0) {
                await connection.rollback();
                return false;
            }

            // Supprimer les associations du membre avec ses livres
            await connection.execute(
                'DELETE FROM members_has_books WHERE member_id = ?',
                [id]
            );

            // Supprimer le compte du membre
            const [result] = await connection.execute(
                'DELETE FROM members WHERE id = ?',
                [id]
            );

            // Valider la transaction
            await connection.commit();

            return result.affectedRows > 0;

        } catch (error) {

            // Annuler les opérations en cas d'erreur
            await connection.rollback();

            throw error;

        } finally {
            // Libérer la connexion
            connection.release();
        }
    }
};


export { db_members };
