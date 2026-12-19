# Pixy MDG — Aesthetic Accessories

Single-page showcase website for Pixy MDG (Antananarivo, Madagascar): accessories in stock and custom Pinduoduo orders (1 ¥ = 1,000 Ar). The site content is in French.

## Preview

![Home page — desktop](docs/screenshots/home-desktop.png)

## Structure

One page (`index.html`), one section = one CSS file. Page and styles are kept separate.

```
├── index.html                      Single page, sections in order:
├── css/
│   ├── base.css                    Design tokens, reset, buttons, utilities
│   ├── components/                 header.css · footer.css · modal.css
│   └── sections/
│       ├── hero.css                #home       Hero
│       ├── stock.css               #stock      Items in stock
│       ├── pinduoduo.css           #pinduoduo  Pinduoduo orders (phone mockup)
│       ├── terms.css               #terms      Terms & conditions
│       └── delivery.css            #delivery   Delivery & pickup point
├── js/                             main.js (menu, icons, reveal) · order-modal.js
└── assets/
    └── img/                        favicon.ico/png · apple-touch-icon.png · pinduoduo-app.jpg · pinduoduo-logo.png · products/*.jpg
```

## Development

No build step: open `index.html` in a browser, or serve the folder (`python3 -m http.server`).
Third-party assets are loaded from CDNs: Google Fonts (Inter, Playfair Display, Noto Sans SC) and Lucide icons.

## Conventions

- Commits follow [Conventional Commits](https://www.conventionalcommits.org/), one modified file per commit.
- Work happens directly on `main`.
