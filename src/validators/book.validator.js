// Critères de validation pour la création de livres
export function validateBookCreation(data) {

    const errors = {};
    const values = {};

    const allowedFields = [
        'title',
        'genre',
        'author',
        'editor',
        'publication',
        'confirmSimilar'
    ];

    // Vérification du corps de la requête
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        return {
            valid: false,
            errors: { body: 'Données invalides.' },
            values: {},
            confirmSimilar: false
        };
    }

    // Vérification des champs autorisés
    for (const key of Object.keys(data)) {
        if (!allowedFields.includes(key)) {
            errors[key] = 'Ce champ n’est pas autorisé.';
        }
    }

    // Fonction de validation des chaînes de caractères
    function validateString(field, required) {

        const value = data[field];

        if (value === undefined || value === null) {
            if (required) {
                errors[field] = 'Ce champ est obligatoire.';
            } else {
                values[field] = null;
            }
            return;
        }

        if (typeof value !== 'string') {
            errors[field] = 'Ce champ doit être une chaîne de caractères.';
            return;
        }

        const trimmedValue = value.trim();

        if (!trimmedValue) {
            if (required) {
                errors[field] = 'Ce champ est obligatoire.';
            } else {
                values[field] = null;
            }
            return;
        }

        if (trimmedValue.length > 45) {
            errors[field] = 'Maximum 45 caractères.';
            return;
        }

        values[field] = trimmedValue;
    }

    // Champs obligatoires
    validateString('title', true);
    validateString('genre', true);

    // Champs facultatifs
    validateString('author', false);
    validateString('editor', false);

    // Année de publication
    if (data.publication === undefined ||
        data.publication === null ||
        data.publication === '') {

        values.publication = null;

    } else {

        const publication = Number(data.publication);

        if (
            !Number.isInteger(publication) ||
            publication < 1901 ||
            publication > 2027
        ) {
            errors.publication = 'Année de publication invalide.';
        } else {
            values.publication = publication;
        }
    }

    // Confirmation des doublons potentiels
    if (data.confirmSimilar !== undefined) {

        if (typeof data.confirmSimilar !== 'boolean') {
            errors.confirmSimilar = 'La confirmation doit être un booléen.';
        }
    }

    return {
        valid: Object.keys(errors).length === 0,
        errors,
        values,
        confirmSimilar: data.confirmSimilar === true
    };
}
