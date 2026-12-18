# PIXY MDG — Aesthetic Accessories

PIXY MDG is a storefront based in Antananarivo, Madagascar. The website showcases products available in local stock, explains how to place custom orders through Pinduoduo, and provides ordering, delivery, and pickup information.

**The customer-facing website is in French.** Source code comments, project documentation, and developer-facing descriptions are written in English.

## Features

- Brand landing page and responsive navigation.
- Product catalogue for items available in Antananarivo.
- Information and instructions for custom Pinduoduo orders.
- Order terms, deposit requirements, and estimated delivery times.
- Local delivery and pickup details.
- Order modal with a pre-filled message that customers can copy and send through Facebook.
- Responsive layout, hover effects, and scroll/entry animations.
- PIXY logo used in the site header and browser favicon.

## Repository structure

```
.
├── index.html              # Main page, including page content, styles, and interactions
├── README.md               # Project documentation
├── assets/
│   └── images/
│       └── logo.png        # PIXY brand logo and favicon
├── sections/               # Reference section files retained in the repository
└── styles/
    └── base.css            # Legacy stylesheet retained in the repository
```

The deployed website is currently assembled in `index.html`. The files under `sections/` and `styles/` are retained as part of the repository structure; they are not currently imported as separate modules by the deployed page.

## Tech stack

- HTML5
- Tailwind CSS, loaded from its CDN
- CSS for custom styling, responsive layouts, and animations
- Vanilla JavaScript for interactive elements such as the mobile navigation, order modal, and scroll effects
- Lucide for icons
- Google Fonts: Inter and Playfair Display

Tailwind CSS, Lucide, and Google Fonts are loaded from external CDNs.

## Local development

Open `index.html` in a browser, or serve the repository with any static HTTP server. No build step is currently required.

## Contact and orders

Facebook page: https://web.facebook.com/pixymdg

## Deployment

The website is deployed on [Vercel](https://vercel.com/).
