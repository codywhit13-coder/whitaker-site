# CLAUDE.md

This file provides guidance to Claude Code when working in this repository.

## Project Overview

Static 7-page website for **Whitaker Auto Body & Towing** â€” a 5-division automotive business in Salem, MO.
No build tools, no frameworks. Pure HTML/CSS/JS, deployable to GitHub Pages or Netlify.

## File Structure

```
/
â”œâ”€â”€ index.html        Home (hero, 5-service grid, about, CTA banner)
â”œâ”€â”€ mechanical.html   Mechanical Repair
â”œâ”€â”€ autobody.html     Auto Body Repair (with before/after gallery)
â”œâ”€â”€ scrap.html        Scrap Metal Processing
â”œâ”€â”€ parts.html        Used Car Parts / Junkyard
â”œâ”€â”€ towing.html       Towing Services (24/7 phone CTA)
â”œâ”€â”€ contact.html      Contact form + sidebar
â”œâ”€â”€ css/
â”‚   â””â”€â”€ styles.css    All styles: variables, dropdown nav, components, responsive
â”œâ”€â”€ js/
â”‚   â””â”€â”€ main.js       Nav, dropdown, scroll, lightbox, form validation
â””â”€â”€ images/
    â”œâ”€â”€ logo.png       Business logo (user-provided â€” replace placeholder)
    â”œâ”€â”€ hero-bg.jpg    Hero background photo
    â”œâ”€â”€ gallery/       before-NN.jpg / after-NN.jpg pairs (auto body page)
    â””â”€â”€ services/      Per-service section images (optional)
```

## Brand

| Property      | Value                        |
|---------------|------------------------------|
| Business      | Whitaker Auto Body & Towing  |
| Phone         | (573) 729-4533               |
| Location      | Salem, MO                    |
| Facebook      | facebook.com/whitakerautobodyandtowing |
| Primary color | #2E5FA8 (steel blue)         |
| Accent color  | #9B3525 (rust/terracotta)    |
| Background    | #1a1a1a dark                 |
| Heading font  | Bebas Neue                   |
| Body font     | Inter                        |

## Navigation

Sticky nav with a **Services dropdown** containing all 5 service page links.
Mobile: hamburger opens full-screen overlay; dropdown expands inline.

## Services (5 Divisions)

| Division           | Page             |
|--------------------|------------------|
| Mechanical Repair  | mechanical.html  |
| Auto Body Repair   | autobody.html    |
| Scrap Metal        | scrap.html       |
| Used Parts         | parts.html       |
| Towing             | towing.html      |

## Common Commands

Local development (PowerShell HTTP server on port 3001):

  powershell.exe -File server.ps1

Or use the launch.json configuration via Claude Preview.

## Code Style

- All CSS uses custom properties (--color-*, --space-*) â€” no magic numbers
- Mobile-first CSS with min-width breakpoints at 480px, 768px, 1024px, 1100px
- JS is one IIFE in main.js; page-specific code guarded with document.querySelector checks
- Gallery images must follow before-NN.jpg / after-NN.jpg naming (used by lightbox JS)

## Key Decisions

- Services dropdown nav (not flat) â€” 5 service links is too many for flat nav
- No email on site â€” contact via phone (573-729-4533) or contact form only
- Towing page has large 24/7 phone CTA prominently above the fold
- Auto body page includes before/after gallery with lightbox (add images to images/gallery/)
- Placeholder images: add real photos to images/hero-bg.jpg and images/gallery/
- Logo: add business logo to images/logo.png (replace placeholder)