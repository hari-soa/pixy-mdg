# Pixy MDG — Aesthetic Accessories

Static showcase website for Pixy MDG (Antananarivo, Madagascar): accessories in stock and custom Pinduoduo orders (1 ¥ = 1,000 Ar). The site content is in French.

## Structure

One section = one page = one CSS file. Pages and styles are kept separate.

```
├── index.html          Home (hero)                 → assets/css/pages/home.css
├── stock.html          Items in stock              → assets/css/pages/stock.css
├── pinduoduo.html      Pinduoduo orders            → assets/css/pages/pinduoduo.css
├── terms.html          Terms & conditions          → assets/css/pages/terms.css
├── delivery.html       Delivery & pickup point     → assets/css/pages/delivery.css
└── assets/
    ├── css/
    │   ├── base.css                 Design tokens, reset, buttons, utilities
    │   ├── components/              header.css · footer.css · modal.css
    │   └── pages/                   one file per page
    ├── js/                          main.js (shared) · order-modal.js (stock page)
    └── img/                         favicon.svg · products/*.svg
```

## Development

No build step: open `index.html` in a browser, or serve the folder (`python3 -m http.server`).
Third-party assets are loaded from CDNs: Google Fonts (Inter, Playfair Display, Noto Sans SC) and Lucide icons.

## Conventions

- Commits follow [Conventional Commits](https://www.conventionalcommits.org/), one modified file per commit.
- Work happens directly on `main`.
