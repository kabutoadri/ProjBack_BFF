import express from 'express';
import {pool} from "../config/database.js";

// Router de test
const healthRouter = express.Router();

/**
 * @openapi
 * /api/health:
 *   get:
 *     tags:
 *       - Health
 *     summary: Vérifie l'état de santé de l'API.
 *     responses:
 *       200:
 *         description: L'API fonctionne.
 *         content:
 *             application/json:
 *                 example:
 *                   status: OK
 *                   message: BFF API is running
 *                   database: connected
 *       503:
 *         description: Communication avec la base de donnée impossible.
 *         content:
 *             application/json:
 *                 example:
 *                   status: ERROR
 *                   message: API is running but database is unavailable
 *                   database: disconnected
 */

// Vérifie l'état de santé de l'API
healthRouter.get('/api/health', async (req, res) => {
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

export default healthRouter;