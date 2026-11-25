import jwt from 'jsonwebtoken';

// =========================================
// MIDDLEWARE D'AUTHENTIFICATION
// =========================================

export function authenticateToken(req, res, next) {

    // Récupération du token
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            error: 'Authentification requise.'
        });
    }

    const token = authHeader.split(' ')[1];
    
    try {
        // Vérification du JWT
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Vérification de la présence de l'identifiant
        if (!decoded.userId) {
            return res.status(401).json({
                error: 'Token invalide.'
            });
        }

        // Informations du membre authentifié
        req.user = {
            id: decoded.userId
        };

        next();

    } catch (error) {
        return res.status(401).json({
            error: 'Token invalide ou expiré.'
        });
    }
}