# SMASTA CARE PHARMACY Website

Premium responsive pharmacy website for SMASTA CARE PHARMACY, Chesongoch, Marakwet East, Elgeyo Marakwet County, Kenya.

## Technology
- HTML5, CSS3 and vanilla JavaScript
- Node.js + Express backend
- Helmet security headers and express-rate-limit
- Responsive layout with lazy-loaded images

## Run locally
1. Install Node.js 18 or later.
2. Clone this repository.
3. Run `npm install`.
4. Copy `.env.example` to `.env`.
5. Run `npm run dev`.
6. Open http://localhost:3000.

For production, run `npm start`.

## Project structure
- `public/index.html` — website pages and content
- `public/styles.css` — responsive styling
- `public/app.js` — mobile navigation and enquiry form
- `server.js` — Express server and enquiry API
- `.env.example` — environment configuration template

## Organisation information
- Vision: Alleviate suffering.
- Mission areas stated in the supplied SMASTA CARE note: disease screening, treatment services, house-to-house advocacy, a child rescue-centre initiative for ages 0–25 years (as written), support for neglected, abused and orphaned children, and home-based care.
- The website presents these as stated mission areas; confirm current programme availability, eligibility and referral arrangements with the organisation before launch.

## Business details
- Business: SMASTA CARE PHARMACY
- Phone / WhatsApp: +254 724 242 185
- Location: Chesongoch, Marakwet East, Elgeyo Marakwet County, Kenya
- Email: not supplied

## Before launch
Confirm opening hours, the exact map pin, services and product availability with the owner. Replace stock images with approved real pharmacy photos where possible. The enquiry endpoint currently logs submissions in server memory only; connect a persistent database and notification provider before relying on it in production. Review the website content and compliance with applicable Pharmacy and Poisons Board and Kenyan requirements.

## Image performance
The website uses resized compressed Unsplash image URLs, prioritizes the hero image, and lazy-loads below-the-fold images. For production, approved images can be converted to WebP/AVIF and served from your own CDN.

## API endpoints
- `GET /api/health` — health check
- `POST /api/enquiries` — accepts name, phone, topic and message

The form does not request medical records or sensitive health details.
