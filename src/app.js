import express from 'express';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yaml';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool } from './config/database.js';
import membersRouter from './routes/member.routes.js';
import booksRouter from './routes/book.routes.js';

// Récupère le chemin complet du fichier app.js.
const __filename = fileURLToPath(import.meta.url);

// Récupère le dossier contenant app.js.
const __dirname = path.dirname(__filename);

// Initialisation d'Express
const app = express();

// Configuration générale
app.disable('x-powered-by');
app.use(express.json());

// =========================================
// SWAGGER - DOCUMENTATION DE L'API
// =========================================

const swaggerPath = path.join(
    __dirname,
    '../docs/openapi.yaml'
);

if (fs.existsSync(swaggerPath)) {
    try {
        const swaggerFile = fs.readFileSync(swaggerPath, 'utf8');

        if (swaggerFile.trim()) {
            const swaggerDocument = YAML.parse(swaggerFile);

            if (swaggerDocument && swaggerDocument.openapi) {
                app.use(
                    '/api-docs',
                    swaggerUi.serve,
                    swaggerUi.setup(swaggerDocument)
                );

                console.log('Documentation Swagger disponible.');

            } else {
                console.warn(
                    'Le fichier OpenAPI ne contient pas une spécification valide.'
                );
            }

        } else {
            console.warn('Le fichier openapi.yaml est vide.');
        }

    } catch (error) {
        console.error(
            'Erreur lors du chargement de Swagger :',
            error.message
        );
    }

} else {
    console.warn('Le fichier openapi.yaml est introuvable.');
}

// =========================================
// ROUTE DE TEST
// =========================================

app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');

        res.status(200).json({
            status: 'OK',
            message: 'BFF API is running',
            database: 'connected'
        });

    } catch (error) {
        console.error('Health check failed:', error.message);

        res.status(503).json({
            status: 'ERROR',
            message: 'API is running but database is unavailable',
            database: 'disconnected'
        });
    }
});

// =========================================
// ROUTES API
// Les routes seront ajoutées ici.
// =========================================

// utilise le router pour gérer les routes liées aux membres
app.use('/api/members', membersRouter);

// utilise le router pour gérer les routes liées aux books
app.use('/api/books', booksRouter);

// =========================================
// GESTION DES ROUTES INEXISTANTES
// =========================================

app.use((req, res) => {
    res.status(404).json({
        status: 'ERROR',
        message: 'Route not found'
    });
});

export default app;