# KMG Consultancy website

A 5-page static site: Home, Study Destinations, Services Provided, About Us and a Book a Free Counselling Session page with a consultation form. Built with plain HTML and CSS (no build step), using Noto Sans, DM Sans and Nunito Sans from Google Fonts, and the KMG Consultancy logo.

## Files

```
index.html          Home
destinations.html   Study Destinations
services.html       Services Provided
about.html          About Us
contact.html         Book a Free Counselling Session (consultation form)
assets/css/styles.css
assets/js/main.js
assets/img/logo.png          header and footer logo (transparent background)
assets/img/favicon-32.png    browser tab icon
assets/img/favicon-192.png   home-screen / touch icon
```

## Host it on GitHub Pages

1. Create a new repository on GitHub (for example `kmg-consultancy`).
2. Upload every file in this folder to the repository root, keeping the `assets` folder structure intact.
3. In the repository, go to **Settings > Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, then save.
5. GitHub publishes the site at `https://<your-username>.github.io/<repository-name>/` within a minute or two.
6. If you want a custom domain (for example `www.kmgconsultancy.com`), add it under **Settings > Pages > Custom domain** and follow GitHub's DNS instructions.

You can also test the site locally before uploading by opening `index.html` directly in a browser, or by running a simple local server from this folder, for example `python3 -m http.server 8000`, then visiting `http://localhost:8000`.

## Things to fill in before launch

- **Contact details:** the Book a Free Counselling Session page (`contact.html`) has placeholder text for the Ooty office, Bangalore office and online session links. Replace these with your real address, phone number and scheduling link.
- **Consultation form:** the form on `contact.html` is a static HTML template. GitHub Pages cannot run server code, so connect the form to a service such as [Formspree](https://formspree.io), [Netlify Forms](https://www.netlify.com/platform/core/forms/) or a Google Form so enquiries reach your inbox or CRM. This usually means changing the `action` attribute on the `<form id="counselling-form">` tag to the endpoint your chosen service gives you.
- **Analytics:** add your Google Analytics, Meta Pixel or other tracking snippet before the closing `</head>` tag on each page if you want to track visits and conversions.
- **Additional destinations:** the Study Destinations page lists Europe, Australia, the UK, North America and Southeast Asia as verified markets, with a short note on other countries still pending official-source verification. Move a country into the main grid once its admissions and visa information has been checked.

## Design notes

- Colors: navy (`#0b2545`), a sky-blue gradient (`#2e8fd9` to `#6fd0ea`) echoing the flight path in the logo, and gold (`#f2a71b`) from the graduation cap tassel.
- Type: Nunito Sans for headlines, DM Sans for navigation, buttons and card titles, Noto Sans for body copy.
- The hero's flight path animates once on page load and respects `prefers-reduced-motion`.
- The site is responsive down to small phone widths, with a collapsible menu under 640px.

## Country destination pages

Use “Why study in [country]?” as the page heading. Explain the destination’s relevance for Indian students and cover these topics in order:

1. Academic Reputation and Programme Strengths
2. Research and Innovation Opportunities
3. International Student Community
4. English-Taught Programme Availability
5. Career-Relevant Industries
6. Student Support and Campus Facilities
7. Cultural and Lifestyle Considerations
8. Important Limitations and Considerations
9. Climate

Support country-specific claims with official sources. Avoid unsupported claims about rankings, employment outcomes or immigration benefits.

Display the Overview as visible page content on every country guide. Use collapsed disclosure panels for the remaining sections. Link each published country guide from the Study Destinations navigation dropdown alongside the full destination directory.
