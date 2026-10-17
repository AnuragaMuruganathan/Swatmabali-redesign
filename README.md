# Swatma Wellness — website redesign

Next.js rebuild of [swatmabali.com](https://swatmabali.com). It uses the original photography, logo, palette (sage `#7fb5a3`, dusty rose `#b97a8a`, cream) and fonts (Candara, Parkinsans, Playfair Display, Cormorant Garamond).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

| What | Where |
| --- | --- |
| All copy (verbatim from the live site) | `content/*.ts`, `content/articles.json` (blog + experience bodies) |
| Contacts, socials, nav, booking & menu links | `content/site.ts` |
| Design tokens (colours, fonts, radii, shadows) | `app/globals.css` (`@theme`) |
| Images / video downloaded from the live site | `public/assets/**` (`manifest.json` maps each file to its original URL) |
| Old `.php` URL → new URL 301 redirects | `next.config.ts` |
| Contact + newsletter endpoint | `app/api/contact/route.ts` |

## Contact form email

Set these environment variables (e.g. in Vercel):

- `RESEND_API_KEY`: a [Resend](https://resend.com) key. Without it, submissions are only logged.
- `CONTACT_TO`: the inbox for enquiries (default `sales@swatma.com`).
- `CONTACT_FROM`: a verified sender, e.g. `Swatma Website <hello@swatmabali.com>`.

## Fonts

Candara is a Windows system font with no free web licence. It is used first wherever it is installed. Elsewhere (Mac, iOS, Android) the site falls back to **Rosario**, a close humanist match. If the client holds a Candara web-font licence, add the files with `next/font/local` in `app/layout.tsx`.

## Content to confirm with the client

These are carried over from the live site unchanged and need a decision:

1. **WhatsApp number.** The live link uses `+94 6287845060251`, which doesn't match the published phone number `+62 878-4506-0251`. This build uses the +62 number (`content/site.ts`).
2. **Experience prices.** Mental Wellness shows "IDR 0.000 (1)" and Physical Wellness shows "IDR 14.000 (2 days / 3 nights)". Both look like data-entry errors, so this build hides price and duration for those two until confirmed (`content/experiences.ts`).
3. **Privacy Policy and Terms.** Both pages show the same placeholder travel-agency text (Reserve Bank of India, BTQ quota). Real policies are needed.
4. **Founder bios.** "Read More" leads nowhere on the live site. Karan's bio stops mid-sentence ("…and Public"), and Dr. Shishir's stops at "one of India's leading…". Only the complete sentences are shown here.
5. **About page.** It mentions four pillars but describes only two.
6. **Hero video.** It is served from Wix's stock library (`11062b_…`). Confirm it is licensed for use outside Wix.
7. **Booking.** "Book Now" buttons still go to the existing `swatmabali.com/booking.php`.
8. **Cafe menu.** The menu PDF is linked from its original host (52 MB, too large to bundle).
9. **Private Yoga page.** The copy breaks off at "Through mindful movement" on the live site too.
10. **Cafe details.** The page has no opening hours or address text, only a map link and the menu PDF.
11. **Photos.** Wellness Studio's "Glimpse" strip is four near-identical shots of one room, and the Testimonials and Gallery heroes are stock images. Real, varied photos would help.
