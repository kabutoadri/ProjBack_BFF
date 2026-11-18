import express from "express";
import {db_members} from "../models/member.model.js";
import {isValidEmail} from "../validators/member.validator.js";
<<<<<<< HEAD
import { updateProfile } from '../controllers/member.controller.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';
=======
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
>>>>>>> origin/main

// Router des membres
const membersRouter = express.Router();

//inscription
membersRouter.post("/register", async (req, res) => {
    try {
        const member = req.body;

        // Vérifie la présence des champs obligatoires.
        if (
            typeof member.firstname !== 'string' || !member.firstname.trim() ||
            typeof member.lastname !== 'string' || !member.lastname.trim() ||
            typeof member.email !== 'string' || !member.email.trim() ||
            typeof member.password !== 'string' || !member.password.trim()
        ) {
            return res.status(400).json({
                error: 'Tous les champs sont obligatoires'
            });
        }

        // format de l'email
        if (isValidEmail(member.email)) {
            const newContact = await db_members.createMember(member.firstname, member.lastname, member.email, member.password);
            const message = `Le contact ${newContact.firstname} ${newContact.lastname} a bien été créé !`;
            res.json({message: message, contact: newContact});
        }
        else{
            res.status(401).json({error: "Format de l'email incorrect"});
        }
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});
// Modification du profil
membersRouter.patch('/me', authenticateToken, updateProfile);

//login
membersRouter.post("/login", async (req, res) => {
    try {
        const memberInfo = req.body;
        const member = await db_members.getMemberByEmail(memberInfo.email);
        if (member === undefined) {
            //Pour la sécurité le message ne décrit pas l'erreur
            res.status(401).json({error: "Login / mot de passe incorrects"});
        } else {
            //compare les hash
            const isPwdValid = await bcrypt.compare(req.body.password, member.password)
            if (!isPwdValid) {
                res.status(401).json({error: "Login / mot de passe incorrects"});
            } else {
                //le token a trois parties : 1. algo de chiffrement (symetric par défaut), 2. le payload (data) and 3. signature
                //le token est encodé en base64
                const token = jwt.sign(
                    { userId: member.id },
                    process.env.JWT_SECRET,
                    { expiresIn: process.env.JWT_EXPIRES_IN }
                )
                res.status(200).json({message: 'membre connecté', token: token});
            }
        }
    } catch (error) {
        res.status(500).json({error: error.message});
    }
});

export default membersRouter;