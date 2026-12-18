# PIXY MDG — Aesthetic Accessories

Site vitrine de **PIXY MDG**, basé à Antananarivo, Madagascar. Le site présente les accessoires disponibles en stock, les commandes personnalisées sur Pinduoduo, les modalités de commande ainsi que les options de livraison et de retrait.

L'interface destinée aux visiteurs est en français.

## Fonctionnalités

- Présentation de la marque et navigation par sections.
- Catalogue des articles disponibles immédiatement.
- Informations sur les commandes Pinduoduo.
- Modalités de commande, acompte et délais.
- Informations de livraison et point de retrait.
- Fenêtre de commande avec message à copier et lien vers Facebook.
- Mise en page responsive et animations d'apparition au défilement.
- Logo PIXY utilisé dans l'en-tête et comme favicon.

## Structure du dépôt

```
├── index.html           # Page complète : contenu, styles et interactions
├── README.md
├── assets/
│   └── images/
│       └── logo.png     # Logo PIXY
├── sections/            # Fichiers de sections conservés dans le dépôt
└── styles/
    └── base.css         # Feuille de styles conservée dans le dépôt
```

La page actuellement déployée est construite dans `index.html`. Les sections, styles et scripts utilisés par cette page sont intégrés ou chargés depuis ce fichier ; les anciens fichiers séparés du dépôt sont conservés pour préserver la structure existante.

## Technologies

- HTML5
- Tailwind CSS via CDN
- CSS pour les styles et animations
- JavaScript natif pour le menu mobile, les animations au défilement et la fenêtre de commande
- Lucide pour les icônes
- Google Fonts : Inter et Playfair Display

Les ressources Tailwind, Lucide et Google Fonts sont chargées depuis leurs CDN respectifs.

## Commander

Page Facebook : https://web.facebook.com/pixymdg

## Déploiement

Le site est déployé avec **Vercel**.
