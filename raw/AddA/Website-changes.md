# What we changed on the ADDA website (in simple words)

Date: 9 December 2026. Branch: `client-updates`.
The look of the old website was not changed. We added pages, fixed the menu, swapped some homepage photos and added a favicon.

## New pages
- **About Us** (`/about/`): who ADDA is, the motto "Your Vision, Our Craft, Their Home", the values, and the SPACE programme.
- **Team** (`/about/team/`): a photo of the team and cards for Adrian and Damien with call buttons.
- **Project Posts** (`/projects/`): photo stories and programme notes. There are 7 posts. Four are about site and factory work. Three are programmes (SPACE, ICE Lab, LEAN & Green) shown in their own "Programmes" section.
- **Benefits of ADDA** (`/benefits/`): what builders and homeowners gain from ADDA.
- **Contact Us** (`/contact/`): a contact form, address, phone numbers, email and a Google Map.

## Menu changes
- New menu: Home, About Us, Project Posts, Difference, Contact Us.
- The other old pages (Build, Nomics, Ice, Tek and the rest) moved into one **Explore** menu so the header still fits. Difference stays in the main menu.
- The About Us dropdown holds **Team** and **Benefits of ADDA**. Clicking "About Us" itself opens the About Us page.
- "Project Blog Posts" was renamed to **Project Posts** everywhere.
- The current page is highlighted. It works on desktop and mobile. The footer has a new Company column with the real address, email and phone numbers.

## How the content was added to the new pages (in simple words)
1. **Read the files.** We read each PDF in `raw/AddA` and the letterhead, and looked at every photo in `raw/projects-images`.
2. **Pick out the facts.** We kept only what the files say. If something was missing (names, dates, places), we left it out.
3. **Write it in plain words.** Each page text is a short rewrite of the source, not a copy.
4. **Keep all text in one file.** Page text, posts, benefits, values and contact details are in `src/data/company.ts`. The page files only show that text, so changing a word in one place updates the page.
5. **Prepare the photos.** Each photo was resized to two web sizes, saved as WebP in `public/assets/img/projects/`, and given a short description for screen readers.
6. **Build each page from the same pieces.** Every new page uses the site's existing parts (hero, buttons, cards, call-to-action band) and the same colours and fonts, so it matches the old pages. Only a small style file, `company.css`, was added.
7. **Check it.** We viewed each page on desktop, tablet and mobile, checked the links and the menu highlight, and ran the build.

## How the new pages were adjusted after your feedback
- **Menu:** "About Us" removed from its own dropdown; "Project Blog Posts" renamed "Project Posts"; Benefits of ADDA moved under About Us; Difference moved to the main menu.
- **Project Posts:** "Delivery to site" merged into another post; programme posts grouped in their own section.
- **Team page:** other placeholder cards removed, buttons recoloured so they can be seen, intro section restyled and animated.
- **Homepage band** ("Designed by you. Engineered by us. Built for the future."): new aerial photo of a housing development, and the band is taller.
- **Favicon:** the small ADDA "A" logo mark now shows in the browser tab (`src/app/icon.png`, `apple-icon.png` and `favicon.ico`, made from the brand logo in `public/assets/img/brand`).

## Where the content came from
- The PDFs in this folder: Values, SPACE Programme, ICE Lab, LEAN & Green Six Habits, LEAN & Green Eight Wastes.
- The ADDA Build letterhead for the address, email and phone numbers.
- The photos in `raw/projects-images`.
- Nothing was invented. The sources gave no team names, job titles, project names, dates or places, so none were added. Printer prices and strategy figures were left out on purpose.

## Where to find the PDF content
- **SPACE**: Project Posts > SPACE, plus a section on About Us and a card on Benefits.
- **ICE Lab**: Project Posts > ICE Lab (marked "planned").
- **LEAN & Green, six habits and eight wastes**: Project Posts > LEAN & Green (marked "planned"), plus a card on Benefits.
- **Values**: About Us page.

## Homepage photos
- Nine of the pictures marked "concept image" were replaced with real project photos.
- The layout, sizes, animations and all SVG artwork were not touched.

## Project Posts clean-up
- "Delivery to site" was merged into the terraces post. It was repeating the same photos.
- Programme posts now sit in their own section under the site and factory posts.

## Team page design
- Only Adrian and Damien are shown, in two cards side by side (one column on mobile). Each has a grey placeholder picture, the phone number, a pink "Call" button and a white-outline "Send a message" button. Replace the pictures when real photos are available.
- Buttons fixed: before, the message link was dark on a dark card and could not be seen.
- The "Our people" section is tidied up: the values sentence is a highlighted quote with a gold line, and there are two buttons ("Call the team" and "Our values").
- Animation: the team photo slides in from the left and settles slowly, and the text fades up one line after another as you scroll to it. It is switched off for people who have reduced motion turned on.
- No team names or job titles were invented.

## Contact form
- It checks the fields in the browser and on the server.
- To send email directly, set `RESEND_API_KEY` and `CONTACT_FROM` on the host. Until then, the form offers a ready-written email to info@addabuild.ie.

## Safety and undoing
- Before any change we saved a restore point: git tag `pre-client-updates`, plus a copy in `c:\adda\backups\`.
- To see every change: `git diff pre-client-updates`.
- Nothing has been committed or pushed yet.

## Where to edit things
- Page text and posts: `src/data/company.ts`
- Menu: `src/components/Header.tsx`; footer: `src/components/Footer.tsx`
- New page styles: `public/assets/css/company.css`
- Full log: `HISTORY.md`
