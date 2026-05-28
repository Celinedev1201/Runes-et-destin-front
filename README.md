# Runes et destin

Site web dynamique dédié aux tirages runiques et à l’accompagnement spirituel.

Le projet propose différents services autour des runes :

- Tirage gratuit de 3 runes
- Tirages premium de 5 et 13 runes
- Génération de thème runique personnalisé
- Répertoire complet des runes et de leurs significations
- Commande de rituels PDF
- Génération automatique de PDF après consultation
- Envoi automatique des consultations par email
- Espace administrateur sécurisé

##  Technologies utilisées

- Node.js : v24.13.1
- React - vite : 19.2.6
- React - router : 7.15.1
- Tailwind : 4.3.0

## Pré-requis

Avant de lancer le projet, assurez-vous d’avoir installé : Node.js

```bash
node -v
npm -v
```

## Installation 

Cloner le repository :
```bash
https://github.com/Celinedev1201/Runes-et-destin.git
```

Entrez dans le dossier du projet et installez les dépendances

```bash
npm install
```
Lancez le projet : 

```bash
npm run dev
```

Le projet sera accessible sur :

```bash
http://localhost:5173
```

## MCD (Modèle conceptuel de données)

```mermaid
erDiagram
    UTILISATEUR ||--o{ CONSULTATION : effectue
    CONSULTATION ||--|{ TIRAGE : contient
    TIRAGE ||--|{ TIRAGE_RUNE : reference
    RUNE ||--o{ TIRAGE_RUNE : apparait_dans
    CONSULTATION ||--o{ COMMANDE_RITUEL : genere
    CONSULTATION ||--o{ ENVOI_EMAIL : envoie

    UTILISATEUR {
      int id_utilisateur PK
      string email
      string role
      datetime created_at
    }

    CONSULTATION {
      int id_consultation PK
      int utilisateur_id FK
      string type_consultation
      datetime date_consultation
      bool premium
    }

    TIRAGE {
      int id_tirage PK
      int consultation_id FK
      int nombre_runes
      string interpretation
    }

    RUNE {
      int id_rune PK
      string nom
      string signification
      string categorie
    }

    TIRAGE_RUNE {
      int id_tirage_rune PK
      int tirage_id FK
      int rune_id FK
      int position
      string orientation
    }

    COMMANDE_RITUEL {
      int id_commande PK
      int consultation_id FK
      string statut
      string fichier_pdf
      datetime created_at
    }

    ENVOI_EMAIL {
      int id_envoi PK
      int consultation_id FK
      string destinataire
      datetime date_envoi
      string statut
    }
```



## Licence

Projet développé dans le cadre d’un projet de développement web.

Usage personnel et pédagogique uniquement.