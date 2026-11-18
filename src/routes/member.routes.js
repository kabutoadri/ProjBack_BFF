
import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import { db_members } from '../models/member.model.js';
import { isValidEmail } from '../validators/member.validator.js';

import {getProfile,updateProfile,deleteProfile} from '../controllers/member.controller.js';

// Router des membres
const membersRouter = express.Router();

// =========================================
// MIDDLEWARE D'AUTHENTIFICATION
// =========================================

function authenticateToken(req, res, next) {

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

// =========================================
// INSCRIPTION
// =========================================

membersRouter.post('/register', async (req, res) => {

    try {
        const member = req.body;

        // Vérification des champs obligatoires
        if (
            typeof member.firstname !== 'string' || !member.firstname.trim() ||
            typeof member.lastname !== 'string' || !member.lastname.trim() ||
            typeof member.email !== 'string' || !member.email.trim() ||
            typeof member.password !== 'string' || !member.password.trim()
        ) {
            return res.status(400).json({
                error: 'Tous les champs sont obligatoires.'
            });
        }

        // Vérification de l'email
        if (!isValidEmail(member.email)) {
            return res.status(400).json({
                error: "Format de l'adresse e-mail incorrect."
            });
        }

        const newMember = await db_members.createMember(
            member.firstname.trim(),
            member.lastname.trim(),
            member.email.trim(),
            member.password
        );

        return res.status(201).json({
            message: 'Membre créé avec succès.',
            member: newMember
        });

    } catch (error) {
        console.error('Erreur inscription:', error);

        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({
                error: 'Cette adresse e-mail est déjà utilisée.'
            });
        }

        return res.status(500).json({
            error: 'Une erreur interne est survenue.'
        });
    }
});

// =========================================
// CONNEXION
// =========================================

membersRouter.post('/login', async (req, res) => {

    try {
        const { email, password } = req.body;

        if (
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                error: 'Email et mot de passe obligatoires.'
            });
        }

        const member = await db_members.getMemberByEmail(email.trim());

        if (!member) {
            return res.status(401).json({
                error: 'Login / mot de passe incorrects.'
            });
        }

        // Comparaison du mot de passe avec son hash
        const isPwdValid = await bcrypt.compare(
            password,
            member.password
        );

        if (!isPwdValid) {
            return res.status(401).json({
                error: 'Login / mot de passe incorrects.'
            });
        }

        // Génération du JWT
        const token = jwt.sign(
            { userId: member.id },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || '1d'
            }
        );

        return res.status(200).json({
            message: 'Membre connecté.',
            token
        });

    } catch (error) {
        console.error('Erreur connexion:', error);

        return res.status(500).json({
            error: 'Une erreur interne est survenue.'
        });
    }
});

// =========================================
// CONSULTER SON PROFIL
// =========================================

membersRouter.get('/me', authenticateToken, getProfile);

// =========================================
// MODIFIER SON PROFIL
// =========================================

membersRouter.patch('/me', authenticateToken, updateProfile);

export default membersRouter;

// =========================================
// SUPPRIMER SON COMPTE
// =========================================

membersRouter.delete('/me', authenticateToken, deleteProfile);