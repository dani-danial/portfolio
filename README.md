# Danial Danny — Interactive 3D Workstation & OS Portfolio

An interactive 3D studio desk portfolio inspired by [henryheffernan.com](https://henryheffernan.com/) and [malsa.dev](https://malsa.dev/), built with **Three.js (WebGL + CSS3DRenderer)**, **React**, **TypeScript**, and **Tailwind CSS**.

## Highlights
- **BIOS Boot Gate**: Retro-modern POST checklist with synthesized Web Audio POST beep and smooth 3D camera zoom-in.
- **3D Studio Desk + CSS3D Monitor**: Handcrafted procedural Three.js desk with dark walnut tabletop, warm clickable desk lamp, mechanical keyboard, rotating PC tower fans, framed CDCS251 blueprint poster, and a pixel-synced interactive 2D OS mapped onto the monitor screen.
- **DanialOS v2.6**: Draggable, resizable multi-window Desktop OS featuring:
  - **Projects Explorer**: All 7 real repositories from `github.com/dani-danial` with filters, stack tags, highlights, and links.
  - **About Me & Resume Timeline**: Profile, skills matrix, and UiTM Melaka Kampus Jasin (CDCS251) education & milestones.
  - **Interactive Terminal**: Real shell commands (`help`, `neofetch`, `whoami`, `projects`, `skills`, `open <app>`, history & tab completion).
  - **Live ASCII Bouquet App**: Embeds `https://dani-danial.github.io/ascii-bouquet/` right inside the OS.
  - **Contact Card**: Quick intro message builder and GitHub links.
- **Mobile PhoneOS Fallback**: Automatically switches to a sleek dark smartphone OS interface on mobile/narrow viewports.

## Local Development
```bash
npm install
npm run dev
```

## Deploy for Free on Cloudflare Pages
1. Create a new GitHub repository (e.g., `dani-danial/portfolio`) and push the contents of this `portfolio/` folder.
2. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Select your new `portfolio` repository and configure:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy** — your site will go live on `*.pages.dev` (and you can attach a custom domain for free anytime).
