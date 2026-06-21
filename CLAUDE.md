# Vantage Accounting — Project Brief

## What this is
A static single-page marketing website for a CGMA-qualified accountant based in Barnsley, South Yorkshire. The business also offers static website builds and basic automation. Target audience: small local businesses (sole traders, Ltd companies, microbusinesses) who need their first website and/or company accounts managed.

## Core pitch
"One stop shop" — accounts and web presence handled together, one practice, one monthly payment. Positioned as small, local, and personal but not obviously a one-man operation.

## Tone
- "We" not "I" — small local practice feel, not a solo freelancer
- Straight-talking, no jargon
- Affordable but professional — not cheap, not corporate
- South Yorkshire / Barnsley local identity is a feature, not an afterthought

## Pricing approach
"Starting from" hints only — no fixed price list. Enquiry form leads to a tailored conversation. Current copy shows £200/month for accounts and £200/month for website, with a bundle rate left deliberately open.

## Tech stack
- Pure HTML + CSS + JavaScript — no build tools, no framework
- Tailwind CSS via CDN (no install required)
- Google Fonts: Inter
- Formspree for the contact form (free tier)
- Opens directly in a browser — no local server needed

## Files
- `index.html` — full single-page site
- `style.css` — hero gradient, navbar scroll effect, mobile menu, custom checkbox styles
- `script.js` — navbar scroll, mobile menu toggle, custom checkbox interaction, Formspree form submission

## Placeholders to replace before going live
| Placeholder | Location | Notes |
|---|---|---|
| `[YOUR EMAIL]` | Footer, form error message, `script.js` mailto fallback | |
| `[YOUR PHONE]` | Footer | |
| `YOUR_FORM_ID` | `<form action="...">` in index.html | Sign up at formspree.io, create a form, paste the ID |

Until Formspree is configured, the Submit button opens the user's email client pre-filled with their enquiry — so the form works immediately without any setup.

## Services offered (accounts card)
Bookkeeping, VAT & MTD compliance, self assessment, CT600, payroll & RTI, confirmation statements, company accounts preparation & filing, ongoing advice & tax planning.

## Key decisions already made
- Branded as "Vantage Accounting" with tagline "See your business more clearly."
- No prices page — enquiry-led to allow per-client assessment
- Single page — sufficient at launch, easy to extend later
- "Starting from £200/month" shown on both service cards; bundle pricing left as "ask us"
