# DigiTale website

Static, three-page agency website: home, services and about. No framework is needed to host it.

    npm install      once
    npm run dev      build and preview at http://localhost:4173
    npm run build    write the finished site to dist/

Vercel builds the site from `main` using `vercel.json`. For any other host, upload the contents of `dist/`.
Don't edit `dist/` directly; it is rebuilt each time.

## Where things are

- `src/content.mjs`: contact details, social links, form destination, services, process and plans
- `build.mjs`: page layouts and headings
- `src/icons.mjs`: service pictograms
- `src/assets/`: styles, motion and favicon

## Before going live

Fill in `site` at the top of `src/content.mjs`. The contact form delivers to `formEndpoint` if set,
otherwise opens WhatsApp, otherwise opens an email. With none of them set it tells visitors it isn't connected.
