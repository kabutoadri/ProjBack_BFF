
// Chargement des variables d'environnement
require('dotenv').config();

const app = require('./app');
const { pool, testConnection } = require('./config/database');

// Port du serveur
const PORT = process.env.PORT || 3000;

let server;

// Démarrage du serveur
async function startServer() {
    try {
        // Vérification de la connexion MySQL
        await testConnection();

        console.log('Connexion à MySQL réussie.');

        // Démarrage d'Express
        server = app.listen(PORT, () => {
            console.log(`BFF API démarrée sur le port ${PORT}`);
        });

    } catch (error) {
        console.error(
            'Erreur lors du démarrage du serveur :',
            error.message
        );

        await pool.end();

        process.exit(1);
    }
}

// Arrêt propre du serveur
async function shutdown(signal) {
    console.log(`\n${signal} reçu. Arrêt du serveur...`);

    if (server) {
        server.close(async () => {
            try {
                await pool.end();

                console.log('Connexions MySQL fermées.');
                process.exit(0);

            } catch (error) {
                console.error('Erreur lors de la fermeture :', error.message);
                process.exit(1);
            }
        });
    } else {
        await pool.end();
        process.exit(0);
    }
}

// Gestion des signaux d'arrêt
process.once('SIGINT', () => shutdown('SIGINT'));
process.once('SIGTERM', () => shutdown('SIGTERM'));

// Lancement de l'application
startServer();
