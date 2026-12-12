# Backup: ADDA-ME (register / sign-in) removed

Made 12 December 2026, before the ADDA-ME page and every link to it were removed.
This folder holds the ORIGINAL copy of every file that was changed, with the same paths as the project.

## What was removed
- The page `src/app/me/` (Register, Sign in, "what ADDA-ME will offer").
- "Me" in the desktop header, mobile menu and footer.
- ADDA-ME tiles on the home, Homeowners and 404 pages (the Ask tile was renumbered 10 -> 09).
- "Save project" (BUILD intake) and "Save to ADDA-ME" (NOMICS) links.
- ASK FAQ "Do I need an account?"; "Saved versions in ADDA-ME" (BUILD); "Saved projects ... in ADDA-ME" (Developers).
- Homeowners steps reworded ("Request advice", "Talk to the team"); ICE page ADDA-ME bar; privacy policy Registration and Registrations lines.
- `/me/` removed from the built-page list in `public/assets/js/modules/route-guard.js`.

## To put it all back
From the project root (c:\adda\adda-next), in PowerShell:

    Copy-Item -Recurse -Force raw\backup-me-register\src\* src\
    Copy-Item -Force raw\backup-me-register\public\assets\js\modules\route-guard.js public\assets\js\modules\route-guard.js

Then restart `next dev`. (This overwrites those files with the originals, so any edits made to them after this backup would be lost. Header "You are here" labels live in header.css, which is not touched.)

To restore only one thing, copy just that file back.
