import express from 'express';
import swaggerUi from 'swagger-ui-express';
import {openApiSpecification} from './swagger.js'
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import membersRouter from './routes/member.routes.js';
import booksRouter from './routes/book.routes.js';
import healthRouter from "./routes/health.toutes.js";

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

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openApiSpecification));

// =========================================
// ROUTE DE TEST
// =========================================

app.use('/api/health', healthRouter);

// =========================================
// ROUTES API
// Les routes seront ajoutées ici.
// =========================================

// utilise le router pour gérer les routes liées aux membres
app.use('/api/members', membersRouter);

// Routes liées aux livres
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