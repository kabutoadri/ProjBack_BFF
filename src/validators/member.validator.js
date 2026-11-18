<<<<<<< HEAD

// Vérification du format d'une adresse e-mail
=======
// Validation du format de l'email
>>>>>>> origin/main
function isValidEmail(email) {
    if (typeof email !== 'string') {
        return false;
    }

    const regexp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    return regexp.test(email.trim());
}

// Validation des données lors de la modification du profil
function validateProfileUpdate(data) {

    const errors = {};
    const values = {};

    // Champs autorisés à la modification
    const allowedFields = [
        'firstname',
        'lastname',
        'email',
        'password'
    ];

    // Vérification du corps de la requête
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return {
            valid: false,
            errors: { body: 'Données invalides.' },
            values: {}
        };
    }

    // Vérification des champs non autorisés
    Object.keys(data).forEach(key => {
        if (!allowedFields.includes(key)) {
            errors[key] = 'Ce champ ne peut pas être modifié.';
        }
    });

    // Vérification du prénom
    if (Object.hasOwn(data, 'firstname')) {
        if (
            typeof data.firstname !== 'string' ||
            !data.firstname.trim() ||
            data.firstname.trim().length > 45
        ) {
            errors.firstname = 'Prénom invalide.';
        } else {
            values.firstname = data.firstname.trim();
        }
    }

    // Vérification du nom
    if (Object.hasOwn(data, 'lastname')) {
        if (
            typeof data.lastname !== 'string' ||
            !data.lastname.trim() ||
            data.lastname.trim().length > 45
        ) {
            errors.lastname = 'Nom invalide.';
        } else {
            values.lastname = data.lastname.trim();
        }
    }

    // Vérification de l'adresse e-mail
    if (Object.hasOwn(data, 'email')) {
        const email = data.email;

        if (
            typeof email !== 'string' ||
            !email.trim() ||
            email.trim().length > 45 ||
            !isValidEmail(email)
        ) {
            errors.email = 'Adresse e-mail invalide.';
        } else {
            values.email = email.trim();
        }
    }

    // Vérification du mot de passe
    if (Object.hasOwn(data, 'password')) {
        if (
            typeof data.password !== 'string' ||
            data.password.length === 0
        ) {
            errors.password = 'Mot de passe invalide.';
        } else {
            values.password = data.password;
        }
    }

    // Vérification qu'au moins un champ est renseigné
    if (Object.keys(data).length === 0) {
        errors.body = 'Aucune information à modifier.';
    }

    return {
        valid: Object.keys(errors).length === 0,
        errors,
        values
    };
}

export {
    isValidEmail,
    validateProfileUpdate
};
