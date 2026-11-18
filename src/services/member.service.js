
import bcrypt from 'bcrypt';
import { db_members } from '../models/member.model.js';

// =========================================
// US-05 - CONSULTATION DU PROFIL
// =========================================

export async function getMemberProfile(memberId) {

    const member = await db_members.findById(memberId);

    if (!member) {
        const error = new Error('Membre introuvable.');
        error.code = 'MEMBER_NOT_FOUND';
        throw error;
    }

    return member;
}

// =========================================
// US-06 - MODIFICATION DU PROFIL
// =========================================

export async function updateMemberProfile(memberId, data) {

    // Vérifier que le membre existe
    const currentMember = await db_members.findById(memberId);

    if (!currentMember) {
        const error = new Error('Membre introuvable.');
        error.code = 'MEMBER_NOT_FOUND';
        throw error;
    }

    // Vérifier si le nouvel email est déjà utilisé
    if (
        data.email &&
        data.email !== currentMember.email &&
        await db_members.emailExists(data.email, memberId)
    ) {
        const error = new Error(
            'Cette adresse e-mail est déjà utilisée.'
        );

        error.code = 'EMAIL_ALREADY_USED';
        throw error;
    }

    // Préparer les données à modifier
    const updatedData = { ...data };

    // Hacher le nouveau mot de passe si nécessaire
    if (Object.hasOwn(updatedData, 'password')) {
        updatedData.password = await bcrypt.hash(
            updatedData.password,
            10
        );
    }

    // Effectuer la modification
    await db_members.updateProfile(memberId, updatedData);

    // Retourner le profil actualisé
    return await db_members.findById(memberId);
}
// =========================================
// US-07 - SUPPRESSION DU COMPTE
// =========================================

export async function deleteMemberAccount(memberId) {

    // Supprimer le compte et ses associations
    const deleted = await db_members.deleteMemberAccount(memberId);

    // Vérifier que le membre existait
    if (!deleted) {
        const error = new Error('Membre introuvable.');
        error.code = 'MEMBER_NOT_FOUND';
        throw error;
    }

    return true;
}