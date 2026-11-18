import express from "express";
import {db_members} from "../models/member.model.js";
import {isValidEmail} from "../validators/member.validator.js";

// Router des membres
const membersRouter = express.Router();

//inscription
membersRouter.post("/register", async (req, res) => {
    try {
        const member = req.body;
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

export default membersRouter;