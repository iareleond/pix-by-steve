# Pix By Steve website

A responsive, dependency-free static website for wedding, family, and corporate photography in Mossel Bay. The design follows the selected Modern Gallery direction. Placeholder art is original CSS composition and is explicitly labelled; it does not represent Steve’s work.

## Preview

From this folder:

```sh
python3 build.py
python3 -m http.server 4173 --directory dist --bind 127.0.0.1
```

Open http://127.0.0.1:4173. HTML generation uses Python’s standard library. CSS and JavaScript are authored in `dist/assets`; rebuilding HTML preserves those files.

## Pages and behaviour

Home; dedicated wedding, family, and corporate pages; About; photography Q&A; enquiry; and a custom 404 page. Responsive navigation, keyboard-accessible native Q&A disclosures, accessible modal, service-aware enquiry links, native form validation, brief download, and clipboard copying are included. No external dependencies, trackers, external fonts, or browser storage.

The enquiry form prepares a text brief locally. It never transmits information or creates a booking. Do not change the button to “Send” until real delivery, failure handling, and appropriate data handling are implemented.

## Search preparation

Every page has its own title, description, visible heading hierarchy, social metadata, and static readable content. Organization, Service, and visible-question-matched FAQPage JSON-LD describe only known facts. No fabricated street address, ratings, prices, profile links, or opening hours. FAQ markup does not guarantee a rich result or AI citation.

The incomplete preview has `noindex, nofollow` and disallows crawling in robots.txt. These are deliberate draft protections. There is no invented canonical domain, sitemap URL, or production URL.

Before public launch:

1. Replace placeholder art with approved, compressed real portfolio photographs and the actual logo. Add descriptive alt text based on each photograph, intrinsic dimensions, responsive sources, and eager loading for the main image only.
2. Confirm contact details, service scope, travel coverage, booking process, any pricing/inclusions, Steve’s biography, and image permissions. The copy avoids unsupported biography and first-person team claims.
3. Connect a real enquiry destination with honest success/error feedback. Verify delivery and publish appropriate privacy information if collecting enquiries.
4. Set the final HTTPS domain. Add canonical URLs, absolute Open Graph URLs and a real preview image, stable absolute schema IDs, and a sitemap containing the canonical public pages.
5. Remove the preview banner and noindex directives; replace robots.txt with the intended public crawling rules and sitemap location. Preserve search and answer-system access according to the owner’s policy.
6. Enable the public build in build.py only after these placeholders and delivery gaps are resolved. The current LIVE=1 guard deliberately stops incomplete publication.
7. Deploy with a proper 404 response and HTTPS. Verify page indexing eligibility and metadata on the deployed host. Submit the sitemap in the site owner’s Search Console and add consistent verified business profile links where available.

## SEO references checked on 6 December 2026

- Google Search Central: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Google Search documentation updates: https://developers.google.com/search/updates

Helpful, specific, crawlable information supports search and AI discovery; rankings and exposure are not guaranteed. A public, indexable deployment is still required.

## Hosting status

The website is deployed for testing with GitHub Pages at https://iareleond.github.io/pix-by-steve/. Source: https://github.com/iareleond/pix-by-steve. The user approved making the repository public. Pushes to main test, build, and deploy the site through .github/workflows/pages.yml. The test deployment retains its preview labels and noindex metadata; it is publicly accessible. No Sites project or Sites hosting credentials were created.

## Camera assistant

The floating **Ask Pix** camera button appears on every page, including the 404 page. The camera artwork is an original local SVG. The accessible chat dialog supports common photography questions, suggested questions, links to relevant service pages, and enquiry preparation within the widget.

This version is an automated FAQ guide with deterministic intent matching, not a live generative AI model or a human operator. Its answers come from the known website facts. It does not invent prices, calendar availability, unsupported services, contact details, or booking confirmations. Unknown questions lead to an enquiry brief. No model account, API key, or external chatbot service is configured.

Clients can enter their service, name, email, preferred date, location, and plans, review the generated brief, edit it, and download it as text. Nothing is sent. Chat and enquiry data are held only in the current page’s memory, with no browser storage; they clear on reload or page navigation. Connecting real delivery requires the business’s confirmed email, WhatsApp number, or booking destination. A generative AI upgrade would also require a server-side model connection and an approved data-handling approach; never put an API key in these browser files.

Widget markup: `assistant.html`. Behaviour: `dist/assets/assistant.js`. Confirmed answer rules: `dist/assets/assistant-knowledge.js`. Run `node checks/assistant.cjs` for the business-fact and response-boundary checks. Rebuild HTML with `python3 build.py` after markup changes.
