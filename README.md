# Yaksha Prime Exports LLP

Static business website for Indian green coffee, spices, jaggery and home textiles. The complete deployable website, including its images and homepage video, is in `dist/`.

## Local preview

Install Node.js 22 or later, open a terminal in this folder and run the following command.

```sh
npm start
```

Visit http://127.0.0.1:4173. There are no package dependencies to install.

To validate JavaScript syntax, asset references, anchors and catalogue data, run the following command.

```sh
npm run check
```

## GitHub Actions deployment

The workflow in `.github/workflows/deploy.yml` validates the source and publishes `dist/` to GitHub Pages on pushes to `main`. You can also run it manually from the Actions tab.

In repository Settings → Pages, choose **GitHub Actions** as the build and deployment source. The expected project URL is https://premabakar.github.io/YakshaPrimeExports/.

GitHub creates the `github-pages` deployment environment on the first run. Any required environment approval must be completed in the repository before deployment can finish.

## Deploying to a domain

Upload the **contents** of `dist/` to the public web folder on a static host. `index.html` belongs at the root of that web folder. The site uses relative asset paths, so it also works under the GitHub Pages project URL.

If you keep GitHub Pages as the host after purchasing a domain, add the domain in Settings → Pages → Custom domain and follow GitHub's DNS instructions. Add a CNAME only after choosing the actual domain.

## Editing content

| File | Purpose |
| --- | --- |
| `dist/index.html` | Section content, navigation and contact details |
| `dist/catalogue.js` | Products, specifications, registrations and certificate records |
| `dist/app.js` | Product filters, details, certificate previews and enquiry form |
| `dist/intro.js` | Splash screen timing |
| `dist/markets-reviews-data.js` | Country list |
| `dist/markets-reviews.js` | Two-lane flag animation |
| `dist/styles.css` and other CSS files | Theme, responsiveness and component styling |
| `dist/assets/yaksha-prime-intro.mp4` | Owner-supplied homepage video |

The catalogue shows 11 product listings. Arabica and Robusta share the Indian Green Coffee listing, with four varieties and their existing specifications.

## Enquiries and certificates

The form validates the buyer's information and prepares a WhatsApp draft for **+91 7676 220551**. The visitor reviews and sends that message in WhatsApp. The site has no backend or enquiry database.

Certificate previews open in an accessible, responsive same-page dialog. Unavailable certificates use a labelled placeholder and offer no download. For an official certificate, update its `tradeCertifications` record's `document` path and set `placeholder` to `false`; for a PDF, provide `previewPages` with an image of each page in order. The Download button serves the original document without changing it.

GSTIN **29AAEFY1157G1Z0** and LLP number **ADB-6529** are the business-provided registration details. The certification statuses and target-market list also come from the business.

## Media

The full circular logo artwork and product photography are retained. The About and hero-poster images are illustrative generated images. The red chilli powder photograph was edited to have a white background. The current 20-second homepage video was supplied by the owner as `Into.mp4` and is included without re-encoding.

Flag SVGs come from the MIT-licensed `lipis/flag-icons` project. The licence and source record are retained in `dist/assets/flags/`. Google Fonts load externally with system font fallbacks.
