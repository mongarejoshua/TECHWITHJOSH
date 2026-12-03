# Tech With Josh

A production-oriented React and Vite corporate website for Tech With Josh.

## Stack

- React 19
- Vite
- JavaScript/JSX
- React Router
- Bootstrap 5
- Bootstrap Icons

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## Configuration

Copy `.env.example` to `.env` and provide values where applicable:

- `VITE_BUSINESS_EMAIL`: contact email shown on the website.
- `VITE_WHATSAPP_NUMBER`: international digits only, for example `254700000000`.
- `VITE_FORM_ENDPOINT`: an external form endpoint such as Formspree or Netlify Functions.
- `VITE_LINKEDIN_URL`, `VITE_FACEBOOK_URL`, `VITE_INSTAGRAM_URL`: verified public social URLs.
- `VITE_CANONICAL_URL`: deployed production origin.

The enquiry form does not claim success until `VITE_FORM_ENDPOINT` is configured and the endpoint returns a successful response.

## Build

```bash
npm run build
npm run preview
```

## Deployment

### Netlify

1. Run `npm run build`.
2. Set the publish directory to `dist`.
3. Add environment variables in Netlify.
4. The included `public/_redirects` file enables SPA route fallback.

### Vercel

1. Import the GitHub repository.
2. Vite is detected automatically.
3. Add environment variables.
4. `vercel.json` provides SPA rewrites.

### GitHub Pages

GitHub Pages may require the Vite `base` setting for project-style URLs and a `404.html` SPA fallback. Configure the repository base in `vite.config.js` before deployment.

## Backend features requiring future work

The repository intentionally does not simulate submissions or administration. CMS-managed articles, newsletter storage, customer accounts, bookings, payments and analytics require real backend services or integrations.
