# Outperform Kenyan Competitors

## What competitors do (sampled 7 Oct 2026)
- **Spotless Touch** (spotlesstouch.co.ke) — cleaning, fumigation and movers in one; trust badges (rating, repeat bookings) at the top; long keyword-rich service text ("sofa cleaning in Nairobi").
- **Zeb Clean** (zebcleaning.co.ke) — "Find the right service" picker; a page per service with what's included, who it suits, how it works, starting cost; Swahili-named packages (Nyumbani, Jikoni, Biashara, Ujenzi); 24-hour re-clean guarantee.
- **Safeguard Cleaners** — "From KSh" prices on every service card, guarantees, same-day service, offer banner with countdown (pushy).
- **CleanOza** — 25+ services with starting prices, multi-service discount code on WhatsApp, counties covered.
- **MohClean** — job time, drying time and re-clean promise per service; real street address shown.
- **Lengo** — lists towns served (Nairobi, Kiambu, Machakos, Kajiado).
- Common weaknesses: cluttered pages, fake-feeling stats and timers, weak mobile layout, no online request tracking, few have products or staffing.

## Where MOH SHINE already leads
One site covering cleaning, fumigation, movers, products shop and staffing; a dedicated page for all 25 services with a built-in request form saved to the database; clean, modern design.

## What we will add
1. **Service finder on the homepage** — pick "Home / Business / Pests / Moving" and get the right service in two taps.
2. **Richer service pages** (all 25): "How it works" steps, typical duration and drying/re-entry time, "Who it's for", a short FAQ, and a "From KSh ___" price line shown only once you supply prices.
3. **Named packages** in local style (e.g. Nyumbani Clean, Biashara Clean, Ujenzi Clean, Hamia Move) combining cleaning + fumigation + moving — our unique edge, since few rivals bundle moving.
4. **Areas we serve** section and a page per main area (e.g. Nairobi, Kiambu, Machakos, Kajiado) for local Google searches — using only the areas you confirm.
5. **Trust strip** — trained staff, own-made products, quote before work, WhatsApp response; ratings/client numbers added only when you give real ones (no invented stats, no countdown timers).
6. **Calm offer ribbon** (optional) for a real promotion such as a bundle discount.
7. **Search visibility**: local business details for Google, service-level keywords in titles ("Sofa Cleaning in Nairobi"), and FAQ markup.
8. **Competitor report** saved to your Files for future reference.

## Needs your input (shown as placeholders until given)
Starting prices, guarantee you're willing to offer (e.g. free re-clean within 48h), areas served, office address, real ratings/client count.

## Technical notes
- Extend `service-catalogue.ts` with `steps`, `duration`, `audience`, `faqs`, optional `priceFrom`; render in `services.$slug.tsx`.
- New `packages` and `areas` data in `site.ts`; dynamic route `areas.$slug.tsx`; homepage finder component.
- JSON-LD LocalBusiness in root and FAQPage on service pages via head scripts.
