# Booking page, product pages with checkout, and photos on every card

## 1. Booking page (`/booking`)

A new "Book a Service" page linked from the top menu and the footer:

- Pick a service (cleaning types, fumigation, staffing, movers, products delivery).
- Pick a date (calendar, past dates blocked) and a time slot.
- Property type, location/estate, notes.
- Name, phone, email.
- On submit: booking is saved, a confirmation email goes to MOH SHINE, and a copy goes to the customer with their service, date and time.
- Clear success screen with a WhatsApp shortcut, plus friendly errors if something fails.

Every booking is stored so you can review them later, with a private admin page (`/admin/bookings`) behind a login showing all bookings newest first, with status (new / confirmed / done).

## 2. Product pages with checkout

- Each of the 10 products gets its own page (e.g. `/products/floor-cleaner`) with a photo, description, uses, pack sizes, price and a **Buy Product** button.
- The products list links each card through to its page.
- Buy adds the product to a simple cart, then a checkout page collects name, phone, email and delivery location and takes payment by **M-Pesa**.
- Paid orders are saved and emailed to you and to the customer; they also appear in the admin area at `/admin/orders`.

## 3. Photos on every card section

Add a photo to each card in these sections, matching the style already used on Industries and Products:

- Staffing: "Where We Supply Staff" and "Staffing Options"
- Home: "What We Do" (already imaged) and remaining card grids
- Cleaning, Fumigation, Movers, Industries, Our Work: every "what we cover / where we work / what we do" card grid
- New photos generated where none exists yet, in the same Kenyan on-site style as the current set.

## Technical notes

- Enable Lovable Cloud for the database (tables: `bookings`, `products`, `orders`, `order_items`, `user_roles`), row-level security so only admins read bookings/orders, and public read for products.
- Admin login via email/password; an admin role table gates `/admin/*`.
- Email: set up a sending domain for the site, then React Email templates for booking confirmation (business + customer) and order confirmation (business + customer), sent from server code.
- M-Pesa: requires a Kenyan payment provider account — Paystack or Flutterwave (both support M-Pesa STK push in Kenya). I will wire the checkout, the payment redirect and the payment webhook against the provider you choose; you supply the API keys and they are stored securely, never in the code.
- Products, prices and pack sizes live in the database so you can change them later without a code change.

## What I need from you before this can go live

1. **Your prices** — price and pack size for each of the 10 products.
2. **The email address** bookings and orders should be sent to.
3. **M-Pesa provider** — Paystack or Flutterwave account, and its API keys.
4. **Working hours / bookable time slots** — so the date and time picker offers real slots.

I can build everything with clearly marked placeholders for 1 and 4, and connect 2 and 3 as soon as you have them.
