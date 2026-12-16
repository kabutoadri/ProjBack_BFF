import express from 'express';
import swaggerUi from 'swagger-ui-express';
import {openApiSpecification} from './config/swagger.js'
import membersRouter from './routes/member.routes.js';
import booksRouter from './routes/book.routes.js';
import healthRouter from "./routes/health.routes.js";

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