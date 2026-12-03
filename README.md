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

1. In Netlify, choose **Add new site → Import an existing project** and connect the GitHub repository.
2. Netlify reads `netlify.toml` to run `npm run build` and publish `dist`.
3. Add the required `VITE_*` environment variables in the site's environment settings.
4. Deploy the site. Netlify will build and deploy future pushes to the connected production branch, and create deploy previews for pull requests.

The included `public/_redirects` file enables SPA route fallback for React Router routes.

### Vercel

1. Import the GitHub repository.
2. Vite is detected automatically.
3. Add environment variables.
4. `vercel.json` provides SPA rewrites.

### GitHub Pages

GitHub Pages may require the Vite `base` setting for project-style URLs and a `404.html` SPA fallback. Configure the repository base in `vite.config.js` before deployment.

## Backend features requiring future work

The repository intentionally does not simulate submissions or administration. CMS-managed articles, newsletter storage, customer accounts, bookings, payments and analytics require real backend services or integrations.
