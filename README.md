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
| Mockups | `docs/maquettes/Mockups/` | Terminé |
| Charte graphique (PDF) | `docs/charte graphique/` | Terminé |

Outil utilisé : FigCraft (alternative open source à Figma).

Choix de conception : une commande porte sur un seul menu (pas de panier), conformément à l'énoncé et au modèle de données.

### Charte graphique

Couleurs :

| Rôle | Couleur | Usage |
|---|---|---|
| Principale | `#5B6B2F` (vert olive) | Header, footer, boutons principaux (texte blanc) |
| Accent | `#E8C14A` (or) | Logo, étoiles des avis, étiquettes (texte foncé), curseur des filtres |
| Fond | `#FAF6EC` (crème) | Fond des pages |
| Texte | `#2B2B24` | Texte courant et titres |
| Alerte | `#A0452A` (terracotta) | Encadré des conditions des menus, messages d'erreur |

Polices (Google Fonts) :

- **Playfair Display** : titres H1 et H2
- **Lato** : titres H3 à H5, texte, boutons, formulaires

| Élément | Desktop | Mobile |
|---|---|---|
| H1 | 26 px | 24 px |
| H2 | 22 px | 20 px |
| H3 | 20 px | 18 px |
| Texte courant | 16 px | 14 px |

### Accessibilité (RGAA)

Chaque combinaison texte/fond a été vérifiée (critère 3.2, niveau AA : 4,5:1 pour le texte courant, 3:1 pour le texte de 24 px et plus) :

| Texte / fond | Ratio | Verdict |
|---|---|---|
| Texte foncé sur crème | 13,2:1 | Conforme |
| Olive sur crème | 5,4:1 | Conforme |
| Blanc sur olive | 5,9:1 | Conforme |
| Texte foncé sur or | 8,2:1 | Conforme |
| Or sur olive | 3,4:1 | Gros texte uniquement (logo) |
| Terracotta sur crème | 5,8:1 | Conforme |
| Or sur crème | 1,6:1 | Interdit en texte |

Autres choix liés à l'accessibilité : texte de 14 px minimum, conditions des menus signalées par un encadré et une icône (la couleur n'est jamais le seul indicateur).

La charte complète est disponible au format PDF dans `docs/charte graphique/`.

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
├── charte graphique/   charte graphique (PDF)
└── maquettes/
    ├── wireframes/     exports PNG des wireframes
    └── Mockups/        exports PNG des mockups
```

## Organisation git

- `main` : version stable
- `dev` : branche de développement
- `feature/...` : une branche par fonctionnalité, créée depuis `dev` et fusionnée dans `dev` après test (via Pull Request)
- `dev` est fusionnée dans `main` une fois testée

Convention des messages de commit : `feat:` (fonctionnalité), `fix:` (correction), `docs:` (documentation).

## Auteur

Marty MEERSCHOUT Aka Pandiii_Panda
