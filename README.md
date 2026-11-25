# ProjBack_BFF
BFF - Bibliothèque Familiale Forever

```text
BFF/
│
├── database/
│   └── schema.sql
│
├── docs/
│   ├── Journal de travail Marc
│   ├── Journal de travail Adriano
│   ├── MCD_BFF.pdf
│   ├── MLD_BFF.mwb
│   ├── MLD_BFF.pdf
│   └── openapi.yaml
│
├── src/
│   │
│   ├── config/
│   │   ├── database.js
│   │   └── swagger.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── member.controller.js
│   │   └── book.controller.js
│   │
│   ├── services/
│   │   ├── auth.service.js
│   │   ├── member.service.js
│   │   └── book.service.js
│   │
│   ├── models/
│   │   ├── member.model.js
│   │   ├── book.model.js
│   │   └── memberBook.model.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── member.routes.js
│   │   └── book.routes.js
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   ├── error.middleware.js
│   │   └── notFound.middleware.js
│   │
│   ├── validators/
│   │   ├── auth.validator.js
│   │   ├── member.validator.js
│   │   └── book.validator.js
│   │
│   ├── utils/
│   │   ├── normalizeText.js
│   │   └── asyncHandler.js
│   │
│   ├── app.js
│   └── server.js
│
├── tests/
│   ├── auth.test.js
│   ├── member.test.js
│   └── book.test.js
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
```