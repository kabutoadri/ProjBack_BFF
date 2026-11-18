import express from "express";
import {db_members} from "../models/member.model.js";
import {isValidEmail} from "../validators/member.validator.js";
import { updateProfile } from '../controllers/member.controller.js';
import { authenticateToken } from '../middlewares/auth.middleware.js';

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
            const newContact = await db_members.createUser(member.firstname, member.lastname, member.email, member.password);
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

export default membersRouter;