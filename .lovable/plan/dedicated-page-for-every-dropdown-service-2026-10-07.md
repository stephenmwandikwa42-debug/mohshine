# Dedicated Page for Every Dropdown Service

## Result

Every item under **Cleaning**, **Fumigation**, **Domestic Movers**, and **Industrial Movers** will open a dedicated page with its own address, heading, relevant information, and enquiry actions. The category names will continue to open the main Cleaning, Fumigation, and Movers overview pages.

## Dedicated pages

### Cleaning

- Office Cleaning Services
- Sofa Set Cleaning Services
- Carpet Cleaning Services
- Post Construction Cleaning
- Steam Cleaning Services
- Sanitary Bins Services
- Garbage Collection Services
- Mattress Cleaning Services
- Vehicle Interior Cleaning Services
- Window Cleaning Services

### Fumigation

- Bedbugs
- Cockroaches
- Termites
- Rats
- Mosquitoes
- Rodents
- Other Pest Control

### Domestic Movers

- House Moving
- Apartment Moving
- Packing & Unpacking
- Furniture Moving

### Industrial Movers

- Office Relocation
- Warehouse Relocation
- Machinery Moving
- Business Relocation

## Page design and content

- Use one consistent professional service-page layout across all 25 pages.
- Give every page a clear service-specific title, introduction, scope of work, preparation or quote requirements, related services, and quote/booking/WhatsApp actions.
- Reuse the most relevant existing photography and approved brand styling; do not invent prices, certifications, or guarantees.
- Give every page unique search and social-sharing titles and descriptions.
- Show a proper “service not found” page for invalid addresses.

## Navigation updates

- Replace all current section links in the dropdowns with links to their dedicated service pages.
- Preserve the recursive menu structure so desktop and mobile show the same destinations.
- Keep Domestic Movers and Industrial Movers as nested menu groups while making each service beneath them independently clickable.
- Ensure menus close correctly after selection and active menu styling remains clear.

## Technical approach

- Add a central service catalogue containing each page’s slug, category, title, copy, image, related services, and metadata.
- Add one dynamic service-detail route that renders a distinct public page and URL for every catalogue entry, avoiding 25 duplicated page templates.
- Keep the current Cleaning, Fumigation, and Movers overview pages and existing public addresses unchanged.
- Validate every dropdown link, page metadata, invalid-address handling, keyboard navigation, and desktop/mobile layouts.
