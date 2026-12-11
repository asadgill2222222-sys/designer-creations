# Designer Creations Ladies Tailoring & Embroidery

Static website for the ladies’ tailoring and embroidery atelier in Um Altarafa, Hay Al Gharb, Sharjah.

## Pages

- `about.html`
- `atelier.html`
- `contact.html`
- `fabrics.html`
- `faq.html`
- `index.html`
- `lookbook.html`
- `services/alterations-resizing.html`
- `services/dress-abaya-stitching.html`
- `services/embroidery-embellishment.html`
- `services/fabric-advice-fittings.html`
- `services/occasion-eid-outfits.html`
- `services.html`

The sitemap contains the 13 content pages. Vercel serves `404.html` for missing pages.

## Deployment

Import the repository into Vercel using the **Other** preset. Select the repository root, leave install and build commands empty, and set the output directory to `.`.

The site origin is https://designer-creations.vercel.app/. To change it, run the following command and redeploy.

```sh
node scripts/set-site-url.mjs https://real-domain
```

This updates HTML metadata, sitemap.xml, robots.txt and this README. Repeating the command with the same origin leaves the files unchanged.

## Mobile loading

Responsive WebP images use srcset, sizes, width and height. Each photo hero has a matching high-priority preload. Below the hero, images load lazily and decode asynchronously. The header uses all three self-hosted WOFF2 fonts, preloaded with anonymous CORS and displayed with font-display: swap. Pages share one stylesheet and a deferred script. Use new filenames when replacing immutable cached images or fonts.

## Publication details

The WhatsApp number **055 833 2840** awaits owner confirmation. The Google rating of **4.9** was read live from Google Maps on 10 Dec 2026 and is displayed without a review count. Photos labelled **Style inspiration** are visual references and do not depict the client’s work.
