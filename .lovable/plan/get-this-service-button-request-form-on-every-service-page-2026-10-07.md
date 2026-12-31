# "Get This Service" Button + Request Form on Every Service Page

## What you'll get

Every service page (all 25: cleaning, fumigation, domestic movers, industrial movers) gets a prominent **"Get This Service"** button. Clicking it opens a request form right on the page (a popup panel, no navigating away), with the service name already filled in. The client enters their details, submits, and the request is saved so you can follow up.

## How it works

1. **Button placement** — a "Get This Service" button appears:
   - in the hero area of each service page, next to the existing call/WhatsApp actions, and
   - in the "Details to Share" card, so it's visible wherever the client is on the page.
2. **The form (popup)** — opens over the page with the service pre-selected and locked in, asking only for:
   - Name * and Phone *
   - Email (optional)
   - Location *
   - Preferred date (optional)
   - Short description of the job *
   - Preferred contact method (phone / WhatsApp / email)
3. **On submit** — the request is saved to the database (a new `service_requests` table) with the service name and a timestamp, the client sees a thank-you confirmation with a WhatsApp option, and the form resets.
4. **Where you see requests** — Cloud → Database → `service_requests`, newest first. (An admin page listing them on the site is still planned once you share the admin email.)

## Technical details

- New table `service_requests` (id, service_slug, service_title, name, phone, email, location, preferred_date, details, contact_method, created_at) with RLS enabled; anonymous visitors cannot read/update/delete — inserts go through a server function (`createServiceRequest` in `src/lib/service-requests.functions.ts`) using the server client, with input validation and basic rate limiting.
- New component `src/components/site/ServiceRequestDialog.tsx` (shadcn Dialog + react-hook-form + zod, same style as the quote form), rendered from `src/routes/services.$slug.tsx`.
- No changes to navigation, other pages, or the existing /quote form.
- Verified by submitting a test request through the form and confirming the row in the database, then deleting that test row.

## Note

Owner email notifications are not included yet — that needs a verified domain on a paid plan. Requests are safely stored in the database either way.
