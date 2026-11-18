import mysql from 'mysql2/promise';
import dotenv from "dotenv";
dotenv.config();

// Création du pool de connexions MySQL
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'BFF',

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Vérification de la connexion à la base de données
async function testConnection() {
    let connection;

    try {
        connection = await pool.getConnection();

        await connection.ping();

        return true;

    } finally {
        if (connection) {
            connection.release();
        }
    }
}

export { pool, testConnection };
