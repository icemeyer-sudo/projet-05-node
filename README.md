# Projet 05 - API Node.js

API REST développée avec Node.js et Express pour la gestion de propriétés immobilières. Elle expose des données stockées dans une base de données MySQL.

## Prérequis

- [Node.js](https://nodejs.org/) v18+
- [MySQL](https://www.mysql.com/) avec une base de données nommée `projet-05`

## Installation

```bash
npm install
```

## Configuration

Créer un fichier `.env` à la racine du projet en vous basant sur l'exemple suivant :

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root
DB_NAME=projet-05
```

## Lancement

```bash
npm start
```

Le serveur démarre par défaut sur le port `5000` (ou celui défini dans `.env`).

## Endpoints

### Général

| Méthode | Route               | Description                              |
|---------|---------------------|------------------------------------------|
| GET     | `/countProperties`  | Retourne le nombre total de propriétés   |

### Propriétés — `/properties`

| Méthode | Route                        | Description                                          |
|---------|------------------------------|------------------------------------------------------|
| GET     | `/properties`                | Retourne les 6 premières propriétés (id, title, cover) |
| GET     | `/properties/page/:page`     | Retourne les propriétés paginées (6 par page)        |
| GET     | `/properties/:id`            | Retourne le détail d'une propriété                   |
| GET     | `/properties/:id/tags`       | Retourne les tags d'une propriété                    |
| GET     | `/properties/:id/equipments` | Retourne les équipements d'une propriété             |
| GET     | `/properties/:id/pictures`   | Retourne les photos d'une propriété                  |

## Structure du projet

```
projet-05-node/
├── index.js          # Point d'entrée, configuration Express et MySQL
├── package.json
├── .env              # Variables d'environnement (non versionné)
└── routes/
    └── properties.js # Routes liées aux propriétés
```

## Technologies

- [Express](https://expressjs.com/) v5
- [mysql](https://www.npmjs.com/package/mysql)
- [dotenv](https://www.npmjs.com/package/dotenv)
- [cors](https://www.npmjs.com/package/cors)
- [nodemon](https://www.npmjs.com/package/nodemon)
