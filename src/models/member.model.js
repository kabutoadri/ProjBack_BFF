import bcrypt from 'bcrypt';
import { pool } from '../config/database.js';

const db_members = {

    createUser: async (firstname, lastname, email, password) => {
        const hashPwd = await bcrypt.hash(password, 10);
        const [result] = await pool.execute(
            'INSERT INTO members (firstname, lastname, email, password) VALUES (?, ?, ?, ?)',
            [firstname, lastname, email, hashPwd]);
        return {id: result.insertId, firstname, lastname, email};
    },
}

export { db_members }