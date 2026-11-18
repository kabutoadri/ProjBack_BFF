import bcrypt from 'bcrypt';
import { pool } from '../config/database.js';

const db_members = {

    createMember: async (firstname, lastname, email, password) => {
        const hashPwd = await bcrypt.hash(password, 10);
        const [result] = await pool.execute(
            'INSERT INTO members (firstname, lastname, email, password) VALUES (?, ?, ?, ?)',
            [firstname, lastname, email, hashPwd]);
        return {id: result.insertId, firstname, lastname, email};
    },

    getMemberByEmail: async (email) => {
        //this syntax (prepared statement, parameters used in the query) prevents from SQL injections
        const [rows] = await pool.execute('SELECT * FROM members WHERE email = ?', [email]);
        return rows[0];
    }
}

export { db_members }