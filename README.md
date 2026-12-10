# Lynko

> **Lynko is a free idea: create your linktree, take it in any language, host it anywhere and use it as yours!**

A personal linktree generator with custom styles, layouts, native responsiveness and downloadable code.
Click, create, download and host it in any place.

---

## Features

**Editor**
- Live preview: every change shows up instantly
- Texts, buttons, social links and websites
- Icons on links and buttons: pick any [Lucide](https://lucide.dev) icon or upload your own
- Pronouns under the name or under the description
- Reorder the sections (header, main, footer) and the buttons
- Button layouts: stacked, inline or icons only

**Style**
- Dark and light themes, plus custom colors for the card and the page (each theme keeps your edits)
- Card background, page background and banner images
- Banner above, behind or below the text, with fit, padding, radius and height
- Glass effect with blur and opacity control
- Border width, color and radius
- Text alignment: left, center or right (website links can be aligned on their own)
- Any font from Google Fonts, with a separate font for the buttons
- Text scale
- Hover and click animations on the card and the buttons
- Description text that rescales on mobile

**Export**
- Ready-to-run **Next.js** project (`.zip`)
- Single **HTML** file
- **JSON** export to self-host your lynko
- Responsive on phone, tablet and desktop
- **Created with Lynko** badge on every published lynko

## Stack

| | |
|---|---|
| Framework | Next.js 16 + React 19 |
| Language | TypeScript |
| Style | Tailwind CSS 4 |
| Icons | Lucide (lucide-react), Icons8 |
| Runtime | bun |

## Getting started

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000) and click **Create now**.

### Self-hosting your own lynko

Lynko can host your own linktree too. Mine lives at [`/lynko/rody`](https://lynko-project.vercel.app/lynko/rody):

1. Create your lynko in the editor (`/creation`).
2. Click **Export JSON** in the sidebar.
3. Replace `src/data/rody.json` with the downloaded file (or create a new route copying `src/app/lynko/rody`). Images go in `public/rody/`.
4. Deploy on Vercel: your linktree is now at `your-domain/lynko/rody`.

Every lynko page shows a small **Created with Lynko** badge with a **+** button to create a new one. The link comes from `src/data/site.ts` (`LYNKO_URL`, now `https://lynko-project.vercel.app`).

### Running a downloaded lynko

```bash
unzip your-name-next.zip
cd your-name
bun install   # or npm install
bun dev       # or npm run dev
```

To change texts, colors or links later, edit `lynko.json`.

## Documentation

Full software documentation (Pressman model): [English](docs/DOCUMENTATION.en.md) · [Português](docs/DOCUMENTATION.pt-BR.md)

## Structure

```
src/
├── app/            # pages (landing, faq, creation, lynko/rody)
├── components/
│   ├── faq/        # faq page
│   ├── landing/    # hero, how-to
│   ├── layout/     # navigation, footer, editor sidebar
│   └── lynko/      # the lynko model and its parts
├── context/        # editor state (LynkoContext)
├── data/           # default lynko, themes, site url and my lynko (rody.json)
├── lib/            # styles and downloads (HTML / Next.js / JSON)
├── styles/         # global css
├── types/          # lynko types
└── utils/          # helpers
```

---

## Credits

**Personally, the base design, the landing page and the idea are mine.**
The back-end and the features were ideas created part by me and part by Claude.

Best regards to Claude, which I used to build this.
Special thanks to @detrew and to Claude, who made my bigger learning in Next.js possible, and to Claude, who helped me finish this project.

### Author

**Rody** · [@1rody](https://github.com/1rody) · creator and main author

- The idea and the base design
- Landing page and layout (navigation, footer, hero, how-to)
- Lynko model modularized in parts (header, main, footer)
- Editor sidebar idealized and mocked: theme, background, colors, information, sections order, buttons and links
- Part of the downloads back-end

### Contributor

**Claude** · [Anthropic](https://www.anthropic.com/claude)

- Editor reactivity: shared state (context), types and default data, so every sidebar control really changes the lynko
- Downloads: single HTML file and ready-to-run Next.js project, together with Rody
- Page background, glass effect, border, text alignment and Google Fonts
- Banner with position, fit, padding and radius
- Themes that keep your edits, hover/click animations and mobile text rescale
- Button layouts (stacked, inline, icons only) and text scale
- Landing clip of the editor creating a lynko from the mock (`public/assets/LynkoClip.webm` / `.mp4`)
- Link and button icons (Lucide or upload), buttons font, pronouns place and website links alignment
- Responsive editor (mobile edit/preview toggle) and browser tests

### Code share (estimate)

| | Code |
|---|:---:|
| Rody | ~55% |
| Claude | ~45% |

Idea, design and landing page: **100% Rody**.

---

## What's next

Maybe more updates soon!
Want to give a suggestion? Talk to me.
