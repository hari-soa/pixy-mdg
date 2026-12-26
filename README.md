# Pixy MDG — Aesthetic Accessories

Single-page showcase website for Pixy MDG (Antananarivo, Madagascar): accessories in stock and custom Pinduoduo orders (1 ¥ = 1,000 Ar). The site content is in French.

## Preview

![Home page — desktop](docs/screenshots/home-desktop.png)

## Design

Same visual identity as the Pixy quote app: a soft magazine style with pastel sage, sky blue, beige and butter yellow (no pink), Fraunces for titles and DM Sans for text, a floating navigation bar, organic shapes, small hand-drawn illustrations and light animations (disabled when reduced motion is requested).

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
    ├── fonts/                      Fraunces and DM Sans (self-hosted, OFL)
    ├── images/                     logo.png
    └── img/                        favicon.ico/png · apple-touch-icon.png · pinduoduo-app.jpg · pinduoduo-logo.png
        ├── drawings/               parcel.svg · bag.svg · scooter.svg
        └── products/               product photos
```

## Development

No build step: open `index.html` in a browser, or serve the folder (`python3 -m http.server`).
Third-party assets are loaded from CDNs: Google Fonts (Noto Sans SC, for the Chinese character) and Lucide icons.

## Conventions

- Commits follow [Conventional Commits](https://www.conventionalcommits.org/), one modified file per commit.
- Work happens directly on `main`.
