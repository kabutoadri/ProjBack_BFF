
import { updateMemberProfile } from '../services/member.service.js';
import { validateProfileUpdate } from '../validators/member.validator.js';

// Modification du profil d'un membre
export async function updateProfile(req, res) {

    try {
        // Récupérer l'identifiant du membre authentifié
        const memberId = req.user?.id;

        if (!memberId) {
            return res.status(401).json({
                error: 'Authentification requise.'
            });
        }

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

        // Membre inexistant
        if (error.code === 'MEMBER_NOT_FOUND') {
            return res.status(404).json({
                error: 'Membre introuvable.'
            });
        }

        // Adresse email déjà utilisée
        if (
            error.code === 'EMAIL_ALREADY_USED' ||
            error.code === 'ER_DUP_ENTRY'
        ) {
            return res.status(409).json({
                error: 'Cette adresse e-mail est déjà utilisée.'
            });
        }

        // Erreur serveur
        return res.status(500).json({
            error: 'Une erreur interne est survenue.'
        });
    }
}
