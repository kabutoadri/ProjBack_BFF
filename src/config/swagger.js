import swaggerJsdoc from 'swagger-jsdoc'

// Contiens les options swagger-jsdoc
const Options = {
    definition: {
        openapi: '3.0.4',
        info: {
            title: 'BFF - Bibliothèque Familiale Forever',
            description: 'API REST permettant de gérer une bibliothèque familiale partagée, les comptes de ses membres et le catalogue de livres.',
            version: '1.0.0',
        },
        servers : [
            {
                url : 'http://localhost:3000/',
                description: 'Serveur local de développement'
            },
        ],
        tags: [
            { name: 'Health', description: "État de santé de l'API" },
            { name: 'Members', description: 'Gestion des membres' },
            { name: 'Books', description: 'Gestion des livres' },
        ],
        "components":
            {
                "schemas":
                    {
                        "RegistrationRequest":
                            {
                                "type": "object",
                                "properties":
                                    {
                                        "firstname": { "type": "string", "maxLength": 45, "example" :"Marc"  },
                                        "lastname" : { "type": "string", "maxLength": 45, "example" :"Schilter" },
                                        "email" : { "type": "string", "format": "email", "maxLength": 45, "example" : "marc@example.com" },
                                        "password": { "type": "string", "format": "password", "example" :"MonMotDePasse123" },
                                    },
                                required: ['id', 'firstname', 'lastname', 'email']
                            },

                        "LoginRequest":
                            {
                                "type": "object",
                                "properties":
                                    {
                                        "email": { "type": "string", "format": "email", "example" :"marc@example.com" },
                                        "password" : { "type": "string", "format": "password", "example" :"MonMotDePasse123" },
                                    },
                                required: ['email', 'password']
                            },

                        "ProfileUpdate":
                            {
                                "type": "object",
                                "minProperties": 1,
                                "properties":
                                    {
                                        "firstname": { "type": "string", "minLength": 1, "maxLength": 45, "example" :"Marc" },
                                        "lastname" : { "type": "string", "minLength": 1, "maxLength": 45, "example" :"Schilter" },
                                        "email" : { "type": "string", "format": "email", "maxLength": 45, "example" : "nouveau@example.com" },
                                        "password" : { "type": "string", "format": "password", "example" : "NouveauMotDePasse123" },
                                    },
                                required: []
                            },

                        "BookCreation":
                            {
                                "type": "object",
                                "properties":
                                    {
                                        "title": { "type": "string", "minLength": 1, "maxLength": 45, "example" :"Le Petit Prince" },
                                        "genre" : { "type": "string", "minLength": 1, "maxLength": 45, "example" :"Conte" },
                                        "author" : { "type": "string", "maxLength": 45, "example" : "Antoine de Saint-Exupéry" },
                                        "editor" : { "type": "string", "maxLength": 45, "example" : "Gallimard" },
                                        "publication" : { "type": "integer", "minimum": 1901, "example" : "1943" },
                                    },
                                required: ['title', 'genre']
                            }
                    }
            }
    },
    apis: ['./src/routes/*.js'], // trouver des informations dans les routes pour générer de la documentation
};

const openApiSpecification = swaggerJsdoc(Options);
export {openApiSpecification};