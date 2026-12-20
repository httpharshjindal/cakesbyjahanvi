# Cakes by Jahanvi

A React + Vite storefront for Cakes by Jahanvi, a home bakery in Saraswati Lok, Meerut offering custom cakes, celebration cakes, hand-finished chocolates and festive or bulk orders.

## Local development

```powershell
cd client
npm install
npm run dev
```

## Pages

- `/` — Home, featured cakes and chocolates
- `/collections` — Cake and chocolate gallery
- `/custom-gifts` — Custom cake information and WhatsApp enquiry
- `/premium-chocolate` — Hand-finished artisan chocolates
- `/corporate-gifting` — Bulk, festive and corporate order enquiries

## Brand contact

- WhatsApp / Phone: +91 89791 88685
- Instagram: @cakes_by_jahanvii
- Location: Saraswati Lok, Meerut
- Tagline: Homemade with love

## Brand assets

Brand assets are in `client/public/` with clean, descriptive names such as `brand-logo.jpg`, `cake-rainbow.jpg` and `chocolate-bonbons.jpg`.

## Deployment

The GitHub Actions workflow builds and deploys the Vite app from `client/`. Configure repository secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, and `VERCEL_PROJECT_ID` with Cakes by Jahanvi's own Vercel project before enabling deployments.
