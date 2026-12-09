# ADDA website – project history

A record of the work on the Next.js version. Add new entries at the top of the log.

## Log

### 9 December 2026

**Client updates: new pages, navigation, homepage photos** (branch `client-updates`)
- Checkpoint before any edit: git tag `pre-client-updates` (commit `1537026`) and an outside copy in `c:\adda\backups\` (`.bundle` and `.zip`).
- New pages: About Us (`/about/`), Team (`/about/team/`), Project Posts (`/projects/` and 7 posts, with the three programmes grouped under their own heading), Benefits of ADDA (`/benefits/`), Contact Us (`/contact/`).
- Header: Home, About Us (dropdown with Team and Benefits of ADDA), Project Posts, Difference, Contact Us, and an Explore dropdown that holds the other nine existing pages. Mobile menu and footer updated to match.
- Content comes from the PDFs and the ADDA Build letterhead in `raw/`. The page text is in `src/data/company.ts`.
- Photos from `raw/projects-images` were resized into `public/assets/img/projects/` (blog) and `public/assets/img/home/` (homepage: 9 concept images replaced, served by next/image).
- Contact form: validates in the browser and on the server. To send email, set `RESEND_API_KEY` and `CONTACT_FROM` (and optionally `CONTACT_TO`) on the host. Until then the form offers a ready-written email instead.
- To undo: `git diff pre-client-updates` shows everything; see the hand-over message for revert steps.

### 8 December 2026

**1. Ran the original static website**
- Source: `c:\adda\ADDA-Website-Source-Code` (approved HTML, CSS and JavaScript from the designer). It was not changed.
- Python is not installed on this PC, so a temporary Node.js server was used (`http://localhost:5510`).

**2. Converted the website to Next.js**
- New project: `c:\adda\adda-next` (Next.js 16.5.1, React 19.3.1, TypeScript, App Router).
- Pages converted to React (TSX), with a shared header and footer.
- The 7 detail pages are now built from `src/data/details.json` by one template.
- CSS, fonts, images and behaviour scripts were copied unchanged into `public/assets/`.
- Type check and production build passed.

**3. Turned on the Next.js developer icon**
- Removed `devIndicators: false` from `next.config.ts`. The icon appears only with `npm run dev`.

**4. Tested against the original**
- 18 function checks gave the same result on both sites.
- 14 of 15 desktop pages compared were pixel-identical. The homeowners page differed by 173 pixels.

**5. Published**
- GitHub: https://github.com/Adibutt86/adda (commit `8816d21`, "Convert ADDA website to Next.js").
- Live site on Vercel: https://adda-rho-three.vercel.app/

**6. Added this history file**

## Still to do

- [ ] Make the GitHub repository private (it was public on 8 December 2026).
- [ ] Test by hand: ASK enquiry form, BUILD 4-step intake, mobile footer menu.
- [ ] Check the homeowners page difference, and compare the remaining pages and phone widths.
- [ ] Add a browser tab icon (the client has not supplied one).
- [ ] Supply the missing client content (`[CLIENT INPUT REQUIRED]` markers).

## Future plan (not started)

1. Move calculator settings into one data file.
2. Add an admin panel (suggested: Payload CMS with PostgreSQL).
3. Make the enquiry, project intake and newsletter forms save data and send email.
4. Add ADDA-ME user accounts and file uploads.
5. Cleanup: React components for the behaviour scripts, `next/link`, `next/image`.

Backend work is outside the approved static scope, so confirm it with the client first.

## How to run

```powershell
cd c:\adda\adda-next
npm install     # first time only
npm run dev     # http://localhost:3000
```

Production check: `npm run build`, then `npm run start`.

## Where to change things

| What | Where |
|---|---|
| A page | `src/app/<page>/page.tsx` |
| Header or footer | `src/components/Header.tsx`, `Footer.tsx` |
| Detail page content | `src/data/details.json` |
| A new detail page | Add it to `details.json`, and add its path to `BUILT_PAGES` in `public/assets/js/modules/route-guard.js` |
| Images, CSS, fonts | `public/assets/` |
| Calculator formula | `public/assets/js/modules/nomics.js` |
