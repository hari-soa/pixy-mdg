# PIXY MDG — Aesthetic Accessories

PIXY MDG is a storefront based in Antananarivo, Madagascar. The website showcases products available in local stock, explains how to place custom orders through Pinduoduo, and provides ordering, delivery, and pickup information.

The customer-facing interface is in French. Source code, developer-facing text, and project documentation are in English.

## Features

- Brand landing page and responsive navigation.
- Product catalogue for items available in Antananarivo.
- Instructions for custom Pinduoduo orders.
- Order terms, deposit requirements, and estimated delivery times.
- Local delivery and pickup information.
- Order modal with a pre-filled message customers can copy and send through Facebook.
- Responsive layouts, hover effects, and scroll animations.
- PIXY logo used in the header and as the browser favicon.

## Repository structure

```
.
├── index.html
├── README.md
└── assets/
    └── images/
        └── logo.png
```

The website is implemented in a single `index.html` file. It contains the page markup, styles, and client-side interactions. The logo is the only locally stored image asset; product photography and external libraries are loaded from their respective providers.

## Tech stack

- HTML5
- Tailwind CSS via CDN
- CSS for custom styling, responsive layouts, and animations
- Vanilla JavaScript for interactive elements
- Lucide icons
- Google Fonts: Inter and Playfair Display

## Local development

Open `index.html` in a browser, or serve the repository with any static HTTP server. No build step is currently required.

## Contact and orders

Facebook page: https://web.facebook.com/pixymdg

## Deployment

The website is deployed on [Vercel](https://vercel.com/).
