
import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

import { db_members } from '../models/member.model.js';
import { isValidEmail } from '../validators/member.validator.js';

import {getProfile,updateProfile,deleteProfile} from '../controllers/member.controller.js';
import {authenticateToken} from "../middlewares/auth.middleware.js";

// Router des membres
const membersRouter = express.Router();

/**
 * @openapi
 * /api/members/register:
 *   post:
 *     tags:
 *       - Members
 *     summary: Créer un compte membre.
 *     description: Permet à un nouvel utilisateur de créer un compte dans la bibliothèque familiale.
 *     requestBody:
 *       required: true
 *     content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/RegistrationRequest"
 *           examples:
 *             firstname: Marc
 *             lastname: Schilter
 *             email: marc@example.com
 *             password: MonMotDePasse123
 *     responses:
 *       201:
 *         description: Compte membre créé avec succès.
 *         content:
 *             application/json:
 *                 example:
 *                   message: Membre créé avec succès.
 *                   member:
 *                     id: 1
 *                     firstname: Marc
 *                     lastname: Schilter
 *                     email: marc@example.com
 *       400:
 *         description: Données manquantes ou adresse e-mail invalide.
 *       409:
 *         description: Adresse e-mail déjà utilisée.
 *       500:
 *         description: Une erreur interne est survenue.
 */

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

/**
 * @openapi
 * /api/members/login:
 *   post:
 *     tags:
 *       - Members
 *     summary: Authentifier un membre.
 *     description: Vérifie les identifiants du membre et retourne un JWT permettant d'accéder aux routes protégées.
 *     requestBody:
 *       required: true
 *     content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/LoginRequest"
 *           examples:
 *             email: marc@example.com
 *             password: MonMotDePasse123
 *     responses:
 *       200:
 *         description: Authentification réussie.
 *         content:
 *             application/json:
 *                 example:
 *                   message: Membre connecté.
 *                   token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *       400:
 *         description: Adresse e-mail ou mot de passe manquant.
 *       401:
 *         description: Identifiants incorrects.
 *       500:
 *         description: Une erreur interne est survenue.
 */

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

/**
 * @openapi
 * /api/members/me:
 *   get:
 *     tags:
 *       - Members
 *     summary: Consulter son profil.
 *     description: Retourne les informations personnelles du membre authentifié. Le mot de passe n'est jamais retourné.
 *     responses:
 *       200:
 *         description: Profil récupéré avec succès.
 *         content:
 *             application/json:
 *                 example:
 *                   member:
 *                     id: 1
 *                     firstname: Marc
 *                     lastname: Schilter
 *                     email: marc@example.com
 *       401:
 *         description: Authentification requise, token invalide ou expiré.
 *       404:
 *         description: Membre introuvable.
 *       500:
 *         description: Une erreur interne est survenue.
 */

// =========================================
// CONSULTER SON PROFIL
// =========================================

membersRouter.get('/me', authenticateToken, getProfile);

/**
 * @openapi
 * /api/members/me:
 *   patch:
 *     tags:
 *       - Members
 *     summary: Modifier son profil.
 *     description: Permet au membre authentifié de modifier son prénom, son nom, son adresse e-mail ou son mot de passe. Seuls les champs transmis sont modifiés.
 *     requestBody:
 *       required: true
 *     content:
 *         application/json:
 *           schema:
 *             $ref: "#/components/schemas/ProfileUpdate"
 *           examples:
 *             email: nouveau@example.com
 *     responses:
 *       200:
 *         description: Profil modifié avec succès.
 *         content:
 *             application/json:
 *                 example:
 *                   message: Profil modifié avec succès.
 *                   member:
 *                     id: 1
 *                     firstname: Marc
 *                     lastname: Schilter
 *                     email: nouveau@example.com
 *       400:
 *         description: Données invalides ou aucun champ à modifier.
 *       401:
 *         description: Authentification requise, token invalide ou expiré.
 *       404:
 *         Membre introuvable.
 *       409:
 *         Adresse e-mail déjà utilisée.
 *       500:
 *         description: Une erreur interne est survenue.
 */

// =========================================
// MODIFIER SON PROFIL
// =========================================

membersRouter.patch('/me', authenticateToken, updateProfile);

/**
 * @openapi
 * /api/members/me:
 *   delete:
 *     tags:
 *       - Members
 *     summary: Supprimer son compte.
 *     description: Supprime le compte du membre authentifié ainsi que ses associations avec les livres. Les livres du catalogue sont conservés.
 *     responses:
 *       200:
 *         description: Compte supprimé avec succès.
 *         content:
 *             application/json:
 *                 example:
 *                   message: Votre compte a été supprimé avec succès.
 *       401:
 *         description: Authentification requise, token invalide ou expiré.
 *       404:
 *         Membre introuvable.
 *       500:
 *         description: Une erreur interne est survenue.
 */

// =========================================
// SUPPRIMER SON COMPTE
// =========================================

membersRouter.delete('/me', authenticateToken, deleteProfile);

export default membersRouter;