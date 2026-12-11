# Designer Creations Ladies Tailoring & Embroidery

## Brand idea
A light, refined ladies' atelier: ecru silk and natural linen with soft dusty jade fabric and fine antique-gold zari thread, like a bright Sharjah workroom where dresses and abayas are cut, stitched and embroidered. Premium and calm, with real tailoring cues (pinking-shear edges, running stitches, embroidery hoops).

## Palette: Ecru Silk, Dusty Jade & Zari Gold
| Token | Hex | Use |
|---|---|---|
| ecru | #F8F4EC | main page background, solid hero panel |
| linen | #EFE7DA | alternating section bands, cards |
| jade mist | #DFE8E2 | cool bands, image mats, menu ground |
| pale zari | #EFE4CC | warm highlight strips, closing band |
| zari gold | #C2A060 | DECORATIVE only: running-stitch lines, pinked edges, embroidery motifs (never text) |
| jade line | #7FA595 | DECORATIVE only: hairlines, hoop rings (never text) |
| deep jade | #1F4A3F | primary button fill, floating WhatsApp icon, links, hoop numerals |
| antique gold | #6E5322 | small labels, secondary accents |
| ink | #1E2320 | headings and body text |
| soft ink | #4B524E | secondary text, descriptions |

### Contrast (WCAG, calculated)
| Text colour | ecru #F8F4EC | linen #EFE7DA | jade mist #DFE8E2 | pale zari #EFE4CC |
|---|---:|---:|---:|---:|
| deep jade #1F4A3F | 9.07 | 8.11 | 7.95 | 7.89 |
| antique gold #6E5322 | 6.55 | 5.85 | 5.74 | 5.69 |
| ink #1E2320 | 14.54 | 13.00 | 12.74 | 12.64 |
| soft ink #4B524E | 7.32 | 6.54 | 6.41 | 6.36 |

- Ecru label on deep-jade button / floating WhatsApp icon (#F8F4EC on #1F4A3F): 9.07:1
All text pairs above are at least 5.69:1 (AA needs 4.5:1). Decorative lines are never used for text.

## Typography
- Display: **Della Respira** (an elegant, slightly calligraphic Renaissance serif with a hand-crafted feel; large headings only).
- Body and UI: **Be Vietnam Pro** (a clean, warm, very legible sans; 16px minimum on phones).
- Arabic touches (each with lang="ar" dir="rtl"): «خياطة نسائية وتطريز», «تواصل عبر واتساب», «الشارقة», «خدماتنا», «الموقع», «معرض الأفكار», «من نحن», «اتصل بنا». Font: Noto Naskh Arabic, subset to the glyphs used, joined-letter check. Never invent an Arabic shop name.

## Layout signature: "Pinking shears, running stitch and the embroidery hoop"
- **Section edges:** a dashed running-stitch line in zari gold (short dashes with small gaps, like a hand tacking stitch) with a tiny cross-stitch "x" at its centre, between ecru and linen/jade bands. Not waves, not ridge lines, not ripples.
- **Image frames:** rectangles with ONE side cut in a fine zig-zag pinking-shear edge (CSS mask, alternating left or right side per image), a thin jade-line keyline 8px inside the other three sides. Not arches, not ovals, not double frames, not notches.
- **Home hero:** 100svh bright atelier image. A SOLID ecru name panel along the left edge on wide screens (full height of the lower half), on phones a solid ecru panel across the bottom third whose top edge is pinked; Della Respira name, the Arabic line «خياطة نسائية وتطريز», one short line, a quiet "Our story" link. No WhatsApp, no rating, no pills.
- **Menu:** a "swatch book" side panel from the right: each link is a fabric-swatch card (linen, jade mist, pale zari grounds in turn) with a pinked left edge, page name in Della Respira, each at least 56px tall; focus trap, Esc, focus return; reduced motion = fade.
- **Services index and home:** the editorial service list (fetched 21st code, adapted): large Della Respira rows separated by running-stitch lines, each row with a pinked thumbnail and one line of copy, whole row is the tap target; on desktop the hovered row reveals its image (hover-image style) beside the list.
- **Process (atelier):** zig-zag 4:5 pinked images (stacked image-first on phones) with numerals inside small embroidery-hoop rings (jade ring, gold numeral line).
- **Closing:** pale-zari band under a running-stitch edge: WhatsApp (primary), Call, the Google rating in plain text (no count) with "Read our reviews on Google", the area and "Open in Google Maps". Footer: jade-mist band with a stitch line, modest wordmark, links, area, phone.

## Brand story (verified facts only)
Designer Creations Ladies Tailoring & Embroidery is a ladies' tailoring and embroidery atelier in Um Altarafa, Hay Al Gharb, Sharjah. The site presents it as a calm workroom for dress and abaya stitching, alterations and resizing, embroidery and embellishment, fabric advice and fittings, and occasion and Eid outfits, with every detail confirmed by message. Visitors can message on WhatsApp, call 055 833 2840 or find the atelier on Google Maps.

The closing section shows the Google rating of 4.9, read on 10 Dec 2026, without a review count. The WhatsApp number awaits owner confirmation.
Do NOT use: no founder or staff names, years, prices, hours, durations, awards, client numbers, quotes, specialities, guarantees, licence/permit, brand names, "organic"/"eco"/"halal"/medical claims, home service, kids' services, "our work".

## Pages
Home, Services index, the five service pages, The atelier (our process), Fabrics, Style inspiration (lookbook), About, FAQ & book a fitting, Contact (13).

## Services to feature (5 pages)
| # | Page label | File | Image slot | Source |
|---|---|---|---|---|
| 1 | Dress & abaya stitching | services/dress-abaya-stitching.html | svc-dress-abaya | custom stitching for dresses and abayas, made to your measure |
| 2 | Alterations & resizing | services/alterations-resizing.html | svc-alterations | adjustments to the fit and size of garments you already own |
| 3 | Embroidery & embellishment | services/embroidery-embellishment.html | svc-embroidery | embroidery and embellishment for your garment |
| 4 | Fabric advice & fittings | services/fabric-advice-fittings.html | svc-fittings | discuss fabric choices and fit for your outfit |
| 5 | Occasion & Eid outfits | services/occasion-eid-outfits.html | svc-occasion | custom stitching for Eid and other occasions |

Left out on purpose: prices, opening hours ("Visiting times are confirmed on WhatsApp"), turnaround times, the directory landline, years, staff names, fabric brands, home visits or delivery, testimonials, review counts, licence.

## Design sources

See [the section guide](SECTIONS.md) for the component references and image slots used on each page.
