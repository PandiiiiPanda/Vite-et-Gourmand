# Vite & Gourmand

Application web permettant au traiteur bordelais Vite & Gourmand de présenter ses menus et de recevoir des commandes en ligne.

Projet réalisé dans le cadre de l'ECF du titre professionnel Développeur Web et Web Mobile.

## Liens

- Application en ligne : [à venir]
- Gestion de projet (Trello) : https://trello.com/b/RdRFC78d/ecf-vite-et-gourmand

## Technologies

- Front : HTML5, CSS3, JavaScript
- Back : [à définir]
- Bases de données : [relationnelle] / [NoSQL]

## Conception

### Maquettes

Les maquettes couvrent 3 pages, chacune en version mobile (390 px) et desktop (1440 px) :

- Accueil
- Liste des menus (avec les filtres)
- Détail d'un menu

| Étape | Emplacement | État |
|---|---|---|
| Wireframes | `docs/maquettes/wireframes/` | Terminé |
| Mockups | `docs/maquettes/mockups/` | À venir |

Outil utilisé : FigCraft (alternative open source à Figma).

### Charte graphique

Couleurs :

| Rôle | Couleur | Usage |
|---|---|---|
| Principale | `#5B6B2F` (vert olive) | Header, footer, titres, boutons principaux |
| Accent | `#E8C14A` (or) | Étoiles, étiquettes, soulignements, boutons secondaires (texte foncé dessus) |
| Fond | `#FAF6EC` (crème) | Fond des pages |
| Texte | `#2B2B24` | Texte courant |
| Alerte | `#A0452A` (terracotta) | Conditions des menus, messages d'erreur |

Polices (Google Fonts) :

- **Playfair Display** : titres
- **Lato** : texte, boutons, formulaires

Les contrastes ont été vérifiés selon le RGAA (4,5:1 minimum pour le texte). La charte complète au format PDF sera disponible dans `docs/`.

## Installation en local

### Prérequis

- VS Code
- Git

### Étapes

1. Cloner le dépôt

   ```bash
   git clone https://github.com/PandiiiiPanda/Vite-et-Gourmand.git
   ```

2. [à compléter au fil du projet]

## Organisation du dépôt

```
docs/
└── maquettes/
    ├── wireframes/   exports PNG des wireframes
    └── mockups/      exports PNG des mockups (à venir)
```

## Organisation git

- `main` : version stable
- `dev` : branche de développement
- `feature/...` : une branche par fonctionnalité, créée depuis `dev` et fusionnée dans `dev` après test (via Pull Request)
- `dev` est fusionnée dans `main` une fois testée

Convention des messages de commit : `feat:` (fonctionnalité), `fix:` (correction), `docs:` (documentation).

## Auteur

Marty MEERSCHOUT Aka Pandiii_Panda
