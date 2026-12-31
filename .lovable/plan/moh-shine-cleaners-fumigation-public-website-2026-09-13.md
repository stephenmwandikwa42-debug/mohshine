# MOH SHINE Cleaners & Fumigation — Public Website

Build the full public website from the brief: corporate, blue-led, conversion-focused, with every page driving to Get Quote / Site Visit / WhatsApp / Call.

## Brand and look

- Colours: bright blue/cyan dominant, red reserved for main calls to action and alerts, orange/gold used sparingly for icons and badges, neutrals white / light grey / charcoal.
- Type: Manrope for headings, Inter for body. Short, strong headings — no filler marketing language.
- Restrained styling: crisp cards, subtle shadows, minimal animation, no heavy gradients or glass effects.
- Branding placeholder: a clean "MOH SHINE" wordmark in brand blue until you upload the logo; swapping it in later is a small change.
- Phone and WhatsApp: +254 712 691163. Email and physical address left as clearly marked placeholders until you supply them — nothing invented.

## Shared layout

- Slim top bar: service list on the left; phone, email, WhatsApp on the right.
- Sticky header: logo left, navigation (Home, About, Cleaning with dropdown, Fumigation, Products, Staffing, Movers, Industries, Our Work, Contact) and a red Get Quote button.
- Mobile: hamburger menu, always-visible call/WhatsApp/quote actions, no horizontal scrolling.
- Footer: services, industries, quick links, contact block, tagline "Our Reputation Is Spotless."
- Floating WhatsApp button on all pages.

## Pages

1. `/` Home — hero, services grid (8), about, service packages (7), why us, 6-step process, for business, industries, property managers, work preview, FAQ, final call to action.
2. `/about`
3. `/cleaning` plus `/cleaning/domestic`, `/cleaning/commercial`, `/cleaning/industrial`, `/cleaning/post-construction`, `/cleaning/specialist`
4. `/fumigation`
5. `/products`
6. `/staffing`
7. `/movers`
8. `/industries`
9. `/our-work`
10. `/quote` — detailed quote request form
11. `/contact` — contact details, short enquiry form, hours, service areas
12. `/blog` — article listing scaffold

Every service page ends with related services and quote / site visit / call / WhatsApp actions, so a visitor never has to go back to the home page.

## Content and images

- All copy written from the brief: direct and specific, no vague claims, no invented prices, testimonials or certifications.
- Generated photography for hero and key sections: cleaning teams at work, offices, factories, warehouses, construction sites, pest-control technicians in protective gear, moving crews and vehicles, product shots. Real job photos can replace these later.

## Forms

Quote and contact forms are built with full validation and a clear success message. Until the backend is switched on they do not store or email submissions — enabling that is a follow-up step once you confirm where enquiries should go.

## Technical notes

- TanStack Start file routes under `src/routes`, nested cleaning routes via a `/cleaning` layout.
- Design tokens (colours, fonts, spacing) defined once in `src/styles.css`; components use semantic tokens only.
- Shared components: TopBar, Header with mega/dropdown nav, Footer, ServiceCard, PackageCard, ProcessSteps, IndustryGrid, CTABand, FAQ accordion, WhatsAppFab.
- Per-page `head()` metadata: unique title, description, og and twitter tags. Semantic HTML, alt text, keyboard-accessible nav and forms, lazy-loaded images.

## Not in this phase

Admin area / CMS, database-backed projects, products and blog posts, customer portal. The page structure is built so these can be layered on without a rewrite.
