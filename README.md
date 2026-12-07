# #CalVia2026 — Nfor Carlton & Nwenjoh Sylvia Wedding Website

An interactive, bespoke **"Love Class Boarding Pass"** React wedding website crafted for **Nfor Carlton & Nwenjoh Sylvia** (`Saturday, 19 December 2026` at **Château Beka Hoséré (Oasis Hotel), Ngaoundéré**), styled strictly around the official wedding color palette:

- **Emerald Green** (`#065F46` / `#043D2D`)
- **Beige** (`#FAF5EE` / `#EBD6BC`)
- **Blush Pink** (`#F4B8C1` / `#FDF2F4`)
- **Champagne Gold** foil details (`#C8A152`)

## Quick Start

```bash
npm install
npm run dev
```

Build for production (ready to deploy to Vercel / Netlify / `calvia.cm`):

```bash
npm run build
```

## Replacing Placeholder Photos & Details Later

Everything you need to personalize is centralized in just two places:

1. **All Text, Dates, Contacts, Story, Crew & Gift Details**: `src/data/weddingData.ts`
   - Look for `// TODO:` comments for placeholder sections (Love Story chapters, Bridal Party names, and Mobile Money numbers).
   - Flyer details (Names, Families, Date `19 Dec 2026`, Solemnisation `2:30 PM`, Reception `6:00 PM`, Venue `Château Beka Hoséré (Oasis Hotel), Ngaoundéré`, and Contact numbers `+237 670 741 078` / `+237 696 987 483`) are already pre-filled accurately.
2. **All Photos**: `public/images/`
   - Replace any image using the exact same filename (or update paths in `src/data/weddingData.ts`):
     - `hero-couple.jpg` — Main full-screen hero portrait
     - `story-engagement.jpg` — Chapter I & Gallery
     - `story-proposal.jpg` — Chapter III & Gallery
     - `gallery-traditional.jpg` — Chapter II & Traditional Gallery
     - `gallery-rings.jpg` — Chapter IV & Rings/Stationery Gallery
     - `venue-chateau.jpg` — Venue spotlight & Gallery

## Personalized Invitation Links

You can send personalized links to VIP guests or groups so their name automatically appears on the welcome screen and inside the **Love Class Boarding Pass**:

- Example: `https://calvia.cm/?to=Innovative%20Clan`
- Example: `https://calvia.cm/?to=Dr.%20%26%20Mrs.%20Mbah`

