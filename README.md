# E-WasteWise

[![standard-readme compliant](https://img.shields.io/badge/readme%20style-standard-brightgreen.svg?style=flat-square)](https://github.com/RichardLitt/standard-readme)

> An informational site about e-waste management and recycling in the Philippines.

E-WasteWise explains why e-waste is a problem, shows where to drop it off, and lets visitors estimate the impact of recycling and pledge to do it. It is a single-page Next.js app deployed on Vercel at <https://ewastewise.vercel.app>.

## Table of Contents

- [Background](#background)
- [Install](#install)
- [Usage](#usage)
- [Configuration](#configuration)
- [SEO and Google Search Console](#seo-and-google-search-console)
- [Security](#security)
- [Maintainers](#maintainers)
- [Contributing](#contributing)
- [License](#license)

## Background

The site is organised as snap-scrolling sections:

- **Home**: hero and the case for responsible disposal.
- **About**: UTAUT-based visualisation dashboard.
- **Education**: the education hub.
- **Tools**: environmental impact calculator and quiz.
- **Locator**: Leaflet map of collection points with search, category filters and OSRM road routing.
- **Community**: e-waste pledge, stored in a Neon Postgres database.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4, Framer Motion, Leaflet and `@neondatabase/serverless`.

## Install

Requires Node.js 20 or later.

```sh
git clone https://github.com/dnsxmrs/ewastewise.git
cd ewastewise
npm install
cp .env.example .env
```

Fill in the values in `.env`. See [Configuration](#configuration).

## Usage

```sh
npm run dev     # development server at http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Configuration

All variables are listed in [`.env.example`](.env.example).

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | Neon Postgres connection string (server only). |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical site URL for metadata, `robots.txt` and the sitemap. Defaults to `https://ewastewise.vercel.app`. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | No | Google Search Console verification token. |
| `NEXT_PUBLIC_CARTO_API_KEY` | Yes | CARTO basemap API key for the Locator map tiles. |

### Map tiles

The Locator loads CARTO Dark Matter raster tiles. CARTO requires a free API key, sent as `?key=`; get one at <https://carto.com/basemaps/apikey/>. Without it, tiles show an "API KEY REQUIRED" watermark.

`NEXT_PUBLIC_*` values are bundled into client code, so the key is visible to anyone who opens the site's network tab. Treat it as a public identifier, not a secret.

## SEO and Google Search Console

The app serves metadata (title, description, canonical URL, Open Graph, Twitter card), JSON-LD, `/robots.txt` and `/sitemap.xml`.

1. In [Search Console](https://search.google.com/search-console), add a **URL prefix** property for your site URL.
2. Choose **HTML tag** verification and copy the `content` value of the meta tag.
3. Set it as `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel (Project Settings, Environment Variables) and redeploy.
4. Click **Verify** in Search Console.
5. Under **Sitemaps**, submit `sitemap.xml`.
6. Under **URL Inspection**, inspect the home page and click **Request indexing**.

## Security

Do not commit `.env`. Keep `DATABASE_URL` server-side only. Report vulnerabilities by opening a private security advisory on the GitHub repository.

## Maintainers

[@dnsxmrs](https://github.com/dnsxmrs)

## Contributing

Issues and pull requests are welcome at <https://github.com/dnsxmrs/ewastewise/issues>. Run `npm run lint` and `npm run build` before submitting.

## License

No license has been declared yet, so all rights are reserved by default. Add a `LICENSE` file and update this section.
