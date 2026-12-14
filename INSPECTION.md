# Barry's Homepage — Inspection Notes

Reference: https://www.barrys.com/ (Webflow, checked 14 December 2026)
Viewports: 1440×900, 1366×768, 768×1024, 390×844, 375×667

## Structure (desktop, top to bottom)

| Section | Reference position | Notes |
| --- | --- | --- |
| Fixed header | 0–84px | Transparent over the hero, white after scroll |
| Hero video | 0–602px | Smaller on desktop, 780px on tablet, 700px on mobile |
| Welcome graphic | 602–824px | White band, 396×142 image centred |
| Red Room | 824–1613px | White notch then black block, 682×360 video |
| RUN x LIFT | 1613–2320px | 730px column, two white cards, red pro-tip rule |
| Community timeline | 2320–2844px | Three steps, red connector, black CTA pill |
| Instructors | 2845–3545px | 1024px black card, 512px image |
| Amenities | 3545–4305px | Three white cards on the light-grey page |
| 8+ Million Strong | 4305–4928px | Three photo cards, 355×357 |
| Join the Hustle | 4928–5150px | Heading + black pill |
| Newsletter | 5149–5443px | #DBD9D6, five-column form |
| Footer | 5443–5890px | #111, four link columns + app card |

## Typography and colour

- Headings: Antenna Bold, uppercase, 1.1 line height. 48px hero, 32px section, 28px lifestyle, 24px card, 22px amenity.
- Body: Benton Sans Pro, 16px / 24px. Small copy 14px, labels 12px, legal 10px.
- Colours: #000, #111, #D6001A (red), #EA3805 (orange), #F7F7F7 (page), #DBD9D6 (surface), #D6D6D6 (line), #FFF.
- Radii: buttons 40px; cards 6–8px; language field 2px.
- Container: 1104px; footer and newsletter 1328px; page gutter 40px desktop, 20px mobile.

## Assets used

All images, the hero video, logos and the OTF fonts are the public files served by the reference site and its CDN. They are stored in `public/media` and `public/fonts`. Image crops and focal points follow the reference (`object-fit: cover`, 16:9 card images, 331×178 amenity images).

## Motion observed

- Header background fades from transparent to white after about 24px of scroll (0.35s); the logo inverts and the buttons swap colour.
- Nav links and text links show a width-animated underline on hover.
- The background videos autoplay, loop and are muted with `playsinline`.
- Mobile menu slides down over the page (400ms).
- No scroll-triggered transform or opacity animations were found on the page. Elements with Webflow interaction IDs kept `opacity: 1` and `transform: none` at load and while scrolling, so no scroll reveal or parallax was added.
- The newsletter submits client-side and shows the reference success message.
- `prefers-reduced-motion` disables transitions and smooth scrolling.

## Responsive changes

- Under 1050px the primary nav and account button are replaced by the burger menu.
- Hero grows to 780px at tablet and 700px on mobile; the hero headline is hidden on mobile and only the studio search remains.
- The timeline turns vertical, cards stack, reviews become a scroll-snap carousel with dots, the footer becomes one column and the app card is hidden.

## Not reproduced

- The Cookiebot consent dialog and IntelliMize/analytics scripts are third-party widgets and were left out.
- The seasonal promo announcement bar is hidden (`is-promo-hidden`) in the reference and was left out.
- Links point to the live Barry's destinations instead of in-page anchors.
