# Kenyan-themed photos across the whole site

Replace the four generic photos with a full set of Kenyan-themed images, and give every page, service and product its own picture.

## New photo set

All images generated fresh, shot-style: real Nairobi / Kenyan settings, local crew in clean generic professional uniforms (no fake branding, no readable logos), natural daylight, honest working scenes — not stock-looking studio shots.

**Page heroes (one per page, wide format)**
- Home — cleaning crew at work outside a modern Nairobi office block
- About — team lined up beside their equipment
- Cleaning overview — crew mopping a bright commercial lobby
- Domestic cleaning — apartment interior being cleaned
- Commercial cleaning — open-plan office after hours
- Industrial cleaning — warehouse floor scrubbing machine
- Specialist cleaning — sofa and carpet deep clean
- Fumigation — technician spraying in a home with protective gear
- Products — shelves of cleaning chemicals and supplies
- Staffing — cleaner being briefed by a supervisor
- Movers — crew loading a truck outside a Nairobi apartment
- Industries — collage-style shot of a school corridor being cleaned
- Our Work — before/after style cleaning scene
- Contact / Quote — friendly office desk with phone

**Service cards (8)** — one square photo each for the services listed on the home and cleaning pages.

**Product images** — one photo per product group on the products page.

**Industries** — one photo per industry block.

## Where they appear

- Every page hero gets its photo behind the title, as the current pages already do.
- Service cards on the home page and cleaning overview become picture cards.
- Product and industry blocks gain a photo alongside their text.

## Technical notes

- Images generated into `src/assets/`, imported as ES6 imports, sized and lazy-loaded (except heroes), each with descriptive alt text.
- `PageHero` and the shared card components in `src/components/site/ui.tsx` get an optional image slot so picture cards stay consistent site-wide.
- The four existing files (`hero-team.jpg`, `fumigation.jpg`, `industrial.jpg`, `movers.jpg`) are replaced by the new set and removed.
- No copy, pricing or contact details change.

Roughly 35 images in total, so this runs in batches; the site stays usable throughout.
