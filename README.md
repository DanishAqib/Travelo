# Travelo Services: marketing site

Next.js 16 (App Router, Cache Components, Turbopack) · React 19 · Tailwind CSS 4 · TypeScript. Deploys to Vercel.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build; every page is statically prerendered
```

## Environment

| Variable               | Purpose                                                         |
| ---------------------- | --------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Site origin (defaults to `https://traveloservices.com`) |
| `RESEND_API_KEY`       | Resend API key for the contact form |
| `CONTACT_FROM_EMAIL`   | Sender on a Resend-verified domain, e.g. `Travelo Website <website@traveloservices.com>` |

The contact form routes each enquiry type to `drivers@`, `support@` or `info@traveloservices.com` (see `src/lib/contact.ts`), with country and enquiry type in the subject. Without the Resend variables it asks visitors to email the right inbox directly.

## Where things live

- `src/lib/site.ts`: brand, contact details, store links and navigation. **Placeholders are marked `TODO`.**
- `src/app/*`: pages (`/`, `/about`, `/services`, `/become-a-driver`, `/contact`, `/privacy-policy`, `/terms-and-conditions`), plus `manifest.ts` and icons.
- `src/components/home/*`: Home page sections, one file per Figma section.
- `src/components/icons.tsx`: icons generated from the Figma file (`scripts/gen-icons.py`).
- `src/content/legal/*.json`: legal documents generated from the client's PDFs.

## Updating the legal pages

When the client sends revised PDFs (requires `brew install poppler`):

```bash
python3 scripts/build-legal.py "path/to/Privacy Policy.pdf" "path/to/Terms.pdf"
```

## Security

Headers are set in `next.config.ts`: CSP, HSTS (preload), `X-Frame-Options: DENY`, `nosniff`, a strict Referrer-Policy, Permissions-Policy and COOP.
The CSP is static so pages stay CDN-cached. Script chunks are pinned with Subresource Integrity hashes. `'unsafe-inline'` is needed for scripts because Next.js streams its payload through inline scripts. The site renders no user-supplied content.
