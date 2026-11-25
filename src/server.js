import app from './app.js';
import { pool, testConnection } from './config/database.js';
import dotenv from 'dotenv';
dotenv.config();

const PORT = process.env.PORT || 3000;

let server;

async function startServer() {
    try {
        // Vérification de la connexion MySQL
        const connected = await testConnection();

        if (!connected) {
            throw new Error('MySQL connection test failed');
        }

        console.log('Connexion à MySQL réussie.');

        // Démarrage du serveur Express
        server = app.listen(PORT, () => {
            console.log(`BFF API démarrée sur le port ${PORT}`);
        });

    } catch (error) {
        console.error(
            'Erreur de connexion à MySQL :',
            error.message
        );

        await pool.end();
        process.exit(1);
    }
}

startServer();
