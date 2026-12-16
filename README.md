# BFF - Bibliothèque Familiale Forever

## Introduction

API REST sur la gestion d'une bibliothèque familiale comportant la lecture, écriture et suppression des livres en fonction des
propriétaires de chaque livre. L'API comporte également la création d'un compte membre, la lecture, modification et suppression
de son profil. L'API possède une méthode d'authentification (Login) pour que l'accès à la bibliothèque soit uniquement disponible
pour les membres authentifiés.

## Architecture du projet

```text
BFF/
│
├── database/
│   └── Schema_BFF.sql
│
├── docs/
│   ├── CDC_Back_Adriano_Marc.pdf
│   ├── Journal de travail - Marc Schilter.xlsx
│   ├── Journal-de-travail-AdrianoAlves.xlsx
│   ├── MCD_BFF.pdf
│   ├── MLD_BFF.mwb
│   └── MLD_BFF.pdf
│
├── src/
│   │
│   ├── config/
│   │   └── database.js
│   │   └── swagger.js
│   │
│   ├── controllers/
│   │   ├── book.controller.js
│   │   └── member.controller.js
│   │
│   ├── middlewares/
│   │   └── auth.middleware.js
│   │
│   ├── models/
│   │   ├── book.model.js
│   │   └── member.model.js
│   │
│   ├── routes/
│   │   ├── book.routes.js
│   │   ├── health.routes.js
│   │   └── member.routes.js
│   │
│   ├── services/
│   │   ├── book.service.js
│   │   └── member.service.js
│   │
│   ├── utils/
│   │   └── normalizeText.js
│   │
│   ├── validators/
│   │   ├── book.validator.js
│   │   └── member.validator.js
│   │
│   ├── app.js
│   └── server.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Organisation du projet

Le projet a été organiser par route pour faciliter la différenciation entre les livres, membre ou bien route de test.
Pour différencier nos trois entitées, nous avons utilisé 3 routers différents pour garantir la séparation entre la gestion des livres, la gestion des membres et la route de test de santé pour notre API.

- **src/app.js** : Fichier contenant la configuration de notre API REST.
- **src/server.js** : Sert à charger les variables d'environnement du fichier **.env**, connecter notre API à la base de donnée MySQL et lancer le serveur web.
- **src/config/** : Contient les configurations de la base de donnée et de la documentation Swagger.
- **src/controllers/** : Logique métier sur les requêtes HTTP.
- **src/middlewares/** : Fonction intermédiaire qui vérifie le token d'authentification avant de transmettre la requête au controller.
- **src/models/** : Communication directe avec la base de donnée.
- **src/routes/** : Définition de toutes les routes de l'application. Fait le lien vers le middleware et controller correspondant.
- **src/services/** : Logique métier de l'application. Contrôle que toutes les règles mise en place sont respectées.
- **src/utils/** : Fonctions réutilisables.
- **src/validators/** : Vérifie les critères de validation comme le bon format ou type d'une donnée.
- **.env.example** Exemple pour la création de son propre fichier **.env**.

## Installation du projet

Avant d'éxecuter le projet, il faut créer un fichier **.env** à partir de l'exemple **.env.example** et installer les dépendances nécéssaire.

Avant d'installer des dépendances assurez vous d'avoir installer node.js pour profiter de l'installateur npm. Une fois les prérequis validé, ouvrez le projet dans
un IDE comme IntelliJ, puis ouvrer une instance du terminal et rentrez la commande suivante:

```bash
npm install
```

## Utilisation

Pour démarrer le projet, taper la commande suivante dans le terminal de votre IDE:

```bash
npm run dev
```

Cette commande a pour effet d'éxécuter le projet sur un serveur local de developpement. Ensuite, vous pouvez utiliser l'url suivante sur le navigateur ou dans
Postman: http://localhost:3000/

### Documentation API

Pour en comprendre plus sur l'utilisation de notre API, vous pouvez lancer le projet et taper cette url dans votre navigateur: http://localhost:3000/api-docs/