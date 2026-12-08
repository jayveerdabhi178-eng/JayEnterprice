# Jay Enterprise website

A static, multi-page company website built with HTML, CSS and vanilla JavaScript. It is designed to work on GitHub Pages without a build step or backend.

## Pages

- `index.html` — Home
- `about.html` — About Jay Enterprise
- `services.html` — Service overview and details
- `projects.html` — Illustrative project gallery
- `contact.html` — Enquiry form and WhatsApp link

## Setup before launch

1. In `assets/js/main.js`, set the `recipient` constant in the enquiry form handler to the business's verified email address. Until set, the form validates input but will not send or store information.
2. Replace the WhatsApp link in `contact.html` with the business's verified WhatsApp number using international format (digits only), e.g. `https://wa.me/91XXXXXXXXXX?text=...`. The current link opens WhatsApp's recipient picker because no business number was supplied.
3. Replace illustrative gallery images with approved Jay Enterprise project photographs before presenting them as company portfolio work. Current gallery images are third-party industrial imagery and are clearly identified as illustrative.
4. Review the external image and Google Fonts URLs and replace them with locally hosted, appropriately licensed assets if desired. All page, CSS, JavaScript and favicon paths are relative for GitHub Pages project sites.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server, for example `python3 -m http.server 8000`.

## Form behavior

No backend, database or third-party form account is used. The contact form uses native browser validation and is designed to prepare an email using the visitor's default email application after a verified recipient address is configured. No form details are stored by this site.
