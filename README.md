# Al Irfan Interiors — Next.jss

A responsive Next.js App Router website for Al Irfan Interiors, rebuilt from the supplied static HTML/CSS/JS project and refined with a more premium, client-focused visual system.

## Requirements
- Node.js 20 LTS recommended
- npm 10+

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build
```bash
npm run build
npm start
```

## Routes
- `/` — Home
- `/about` — About
- `/services` — Services index
- `/services/[slug]` — Individual service pages
- `/projects` — Projects inspiration gallery
- `/contact` — Contact information

## Project structure
```text
app/
  about/page.jsx
  contact/page.jsx
  projects/page.jsx
  services/page.jsx
  services/[slug]/page.jsx
  globals.css
  layout.jsx
  not-found.jsx
  page.jsx
components/
  Footer.jsx
  Header.jsx
  SectionHeading.jsx
  ServiceCard.jsx
  WhatsAppFloat.jsx
data/
  site.js
public/
  images/
    premium/              # New high-resolution WebP image set
    ...                   # Original supplied image assets retained
```

## Images
The new `public/images/premium/` WebP image set was created specifically for this website to replace the small original thumbnails in the main service cards, homepage feature, project cards, and service detail pages. The original supplied images remain in the project for reference. The generated visuals are illustrative interior inspiration, not photographs of completed Al Irfan client projects.

## Business details
The WhatsApp contact number and TikTok profile from the supplied website have been retained. Service coverage is described as Islamabad and Rawalpindi.

## Production checklist
Before publishing:
1. Replace the sample inspiration imagery with actual completed project photos where available.
2. Add the final business domain to metadata/canonical and sitemap settings.
3. Confirm the WhatsApp number, social profile, and service-area details.
4. Run `npm install`, `npm run build`, and test the site on mobile and desktop.
5. Configure hosting, analytics, and any required privacy/cookie notices.
