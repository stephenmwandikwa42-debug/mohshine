# Rename the company name to include Movers

## Goal
Change the company name from "MOH SHINE CLEANERS & FUMIGATION SERVICES LTD" to **Moh-Shine Cleaners Movers & Fumigation** everywhere it appears on the site.

## What changes

1. **Site-wide name constant** (`src/lib/site.ts`)
   - `site.name` becomes "Moh-Shine Cleaners Movers & Fumigation" (single source of truth for the business name).

2. **Header wordmark** (`src/components/site/Header.tsx`)
   - Subtitle under the logo changes from "Cleaners & Fumigation" to "Cleaners Movers & Fumigation".
   - The bold "MOH SHINE" text stays as-is to match the shield logo.

3. **Footer** (`src/components/site/Footer.tsx`)
   - Full name line becomes "Moh-Shine Cleaners Movers & Fumigation".
   - Copyright line becomes "© … Moh-Shine Cleaners Movers & Fumigation."

4. **Page titles and descriptions** (~20 route files)
   - Every `title` / `og:title` like "Cleaning | MOH SHINE Cleaners & Fumigation" becomes "Cleaning | Moh-Shine Cleaners Movers & Fumigation".
   - Affected routes: home, about, cleaning (index, domestic, commercial, industrial, post-construction, specialist), fumigation, movers, staffing, industries, our-work, products, booking, quote, contact, blog, and `__root.tsx` (site title + author meta).

5. **Body copy**
   - About page description paragraphs and the home page copy keep the name consistent (they currently say "MOH SHINE Cleaners & Fumigation Services Ltd" or "MOH SHINE").

## What does not change
- The shield logo image, favicon, colors, fonts, navigation, or any page layout.
- "MOH SHINE" alone used as short-form in body copy and WhatsApp messages (still correct as the brand short name).

## Verification
- Search the codebase for any remaining "Cleaners & Fumigation Services" / "CLEANERS & FUMIGATION" strings — zero remaining.
- Load the home page, about, fumigation and a service detail page; confirm headers, tab titles and footer show the new name with no layout issues.
