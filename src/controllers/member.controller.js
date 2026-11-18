
import {
    getMemberProfile,
    updateMemberProfile
} from '../services/member.service.js';

import { validateProfileUpdate } from '../validators/member.validator.js';
import { deleteMemberAccount } from '../services/member.service.js';
// CONSULTATION DU PROFIL
export async function getProfile(req, res) {

    try {
        const memberId = req.user.id;

        const member = await getMemberProfile(memberId);

        return res.status(200).json({
            member
        });

    } catch (error) {
        console.error('Erreur consultation profil:', error);

        if (error.code === 'MEMBER_NOT_FOUND') {
            return res.status(404).json({
                error: 'Membre introuvable.'
            });
        }

        return res.status(500).json({
            error: 'Une erreur interne est survenue.'
        });
    }
}

// MODIFICATION DU PROFIL
export async function updateProfile(req, res) {

    try {
        const memberId = req.user.id;

        // Valider les données reçues
        const validation = validateProfileUpdate(req.body);

        if (!validation.valid) {
            return res.status(400).json({
                error: 'Données invalides.',
                details: validation.errors
            });
        }

        // Appeler le service
        const updatedMember = await updateMemberProfile(
            memberId,
            validation.values
        );

        return res.status(200).json({
            message: 'Profil modifié avec succès.',
            member: updatedMember
        });

    } catch (error) {
        console.error('Erreur modification profil:', error);

        if (error.code === 'MEMBER_NOT_FOUND') {
            return res.status(404).json({
                error: 'Membre introuvable.'
            });
        }

        if (
            error.code === 'EMAIL_ALREADY_USED' ||
            error.code === 'ER_DUP_ENTRY'
        ) {
            return res.status(409).json({
                error: 'Cette adresse e-mail est déjà utilisée.'
            });
        }

        return res.status(500).json({
            error: 'Une erreur interne est survenue.'
        });
    }
}
// SUPPRESSION DU COMPTE
export async function deleteProfile(req, res) {

    try {
        // Récupérer l'identifiant du membre authentifié
        const memberId = req.user.id;

        // Supprimer le compte
        await deleteMemberAccount(memberId);

        return res.status(200).json({
            message: 'Votre compte a été supprimé avec succès.'
        });

    } catch (error) {

        console.error('Erreur suppression compte:', error);

        // Membre inexistant
        if (error.code === 'MEMBER_NOT_FOUND') {
            return res.status(404).json({
                error: 'Membre introuvable.'
            });
        }

        // Erreur serveur
        return res.status(500).json({
            error: 'Une erreur interne est survenue.'
        });
    }
}