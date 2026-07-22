# Aarambh Realty Website

Premium real estate profile and property portfolio website for Aarambh Realty, built with Next.js, TypeScript, and Tailwind CSS.

## What is included

- Responsive public website pages: Home, About, Properties, Property Detail, Services, Our Work, Testimonials, Contact
- Mock Pune property data for residential, commercial, shops, offices, showrooms, and pre-leased assets
- Reusable components for cards, forms, filters, WhatsApp CTA, header, footer, and sections
- Backend-ready enquiry API at `POST /api/enquiries`
- Placeholder backend adapter in `lib/enquiry-store.ts` for future database/admin integration
- `.env.example` for launch and backend configuration

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Useful commands

```bash
npm run lint
npm run build
npm run start
```

## Backend template

The enquiry form submits to:

```txt
POST /api/enquiries
```

Required fields:

- `name`
- `phone`

Optional fields:

- `email`
- `requirement`
- `message`
- `propertyTitle`
- `propertySlug`
- `source`

The current adapter returns a mock enquiry record. In the next phase, replace `createEnquiry` in `lib/enquiry-store.ts` with a real database write and optional notifications.

## Main files to edit

- `lib/data.ts` for site details, mock properties, services, testimonials, and work items
- `components/ContactForm.tsx` for enquiry form behavior
- `app/api/enquiries/route.ts` for backend validation and response
- `app/properties/[slug]/page.tsx` for property detail template
- `app/properties/page.tsx` and `components/PropertiesClient.tsx` for listing and filters
