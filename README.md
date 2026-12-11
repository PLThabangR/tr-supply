# TR Trading & Supply website

A responsive, display-only corporate product catalogue for TR Trading & Supply, a proposed trading division of TR Software Systems Group (Pty) Ltd.

## Included
- React + Vite
- Tailwind CSS v4
- Lucide icons
- Responsive navigation and layout
- Six product supply departments
- About, industries served, sourcing process and contact sections
- Email and WhatsApp enquiry links

## Intentionally not included
This is not an e-commerce application. There is no cart, checkout, payment processing, customer account, inventory management or live stock status.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ recommended.

```bash
npm install
npm run dev
```

Build for deployment:

```bash
npm run build
npm run preview
```

## Before publishing
Update the following placeholders in `src/App.jsx`:
- `YOUR_EMAIL@example.com`
- `YOUR_PHONE_NUMBER`
- `https://wa.me/27XXXXXXXXX` (replace with your WhatsApp number in international format, digits only)

The product descriptions and imagery are illustrative. They are not confirmation of stock, supplier relationships, pricing or product availability. Replace images with licensed product photography before commercial publication if required.

## Deploy
The project can be deployed to Vercel, Netlify or another static hosting provider. For Vercel, import the project repository and use the default Vite settings (`npm run build`, output directory `dist`).
# tr-supply
