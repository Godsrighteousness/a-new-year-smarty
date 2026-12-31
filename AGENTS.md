# A NEW YEAR, SMARTY — AGENTS.md

Permanent project instructions for **A New Year, Smarty**. Read and follow these guidelines before making any changes in this repository.

## Project Purpose

A personal Christian appreciation, devotional, worship, and personal-growth website for a close friend called Smarty.

## Technology

- **React**
- **TypeScript**
- **Vite**
- **Oxlint**
- **GitHub Pages** for hosting
- **Supabase Free** for backend integration later
- Never introduce Firebase Blaze or paid services without the user's explicit approval.

## Design Identity

### Color Palette

| Role | Color |
| --- | --- |
| Deep midnight navy | `#070B16` |
| Premium navy | `#0E1529` |
| Elegant black | `#191923` |
| Muted blush pink | `#D8A8AC` |
| Champagne gold | `#DFBF7D` |
| Sunflower yellow | `#EBBF45` |
| Reading surfaces | Warm ivory (for selected reading surfaces) |

### Aesthetic Direction

- The website must feel warm, personal, premium, cinematic, peaceful, and thoughtfully designed.
- Use tasteful typography, generous spacing, subtle glow effects, beautiful cards, and polished transitions.
- Use sunflowers as occasional surprise accents, never as excessive decoration.

## Core Design Requirements

- Mobile-first responsive design.
- Separate routed pages with reusable components.
- A travelling golden star connecting navigation.
- Hidden sections revealed through deliberate clicks.
- Persistent background music controller.
- Proper loading, empty, and error states.
- Accessible keyboard controls.
- Respect reduced-motion preferences (`prefers-reduced-motion`).

## Project Modules

1. Welcome and Star of the Year.
2. Appreciation letters and photo memories.
3. Open When emotional and biblical library.
4. Prayer Jar with 60 prayers.
5. Declaration Book with structured chapters.
6. Rooted in Christ.
7. Apostle Ankit Sajwan sermon library.
8. Worship and three prayer audio recordings.
9. Thirty Days With God.
10. Daily planner, weekly goals, and habits.
11. Truth Sets Us Free.
12. Favourite Vault.
13. Gratitude and prayer journals.
14. Search across the entire website.
15. Quiet Room and final surprise.

## Sermon Management

- Support full YouTube sermons, Shorts, timestamped clips, weekly recap videos, and hidden teaching statements.
- Sermon records must remain editable independently of React components.
- Provide fields for:
  - `title`
  - `url`
  - `videoType`
  - `startTime`
  - `endTime`
  - `bibleReferences`
  - `verifiedQuotes`
  - `personalNotes`

## Biblical Content

- Centre everything on Jesus Christ and the Gospel.
- Preserve the context of every Scripture.
- Never invent Bible references.
- Never invent direct quotations from Apostle Ankit Sajwan.
- Clearly distinguish quotations, paraphrases, Scripture, and original reflections.
- Explain righteousness through Christ, grace, faith, identity, and the finished work of Jesus.
- Do not turn declarations into magical formulas or guarantees of health and wealth.

## Music

- One central audio controller.
- No overlapping audio.
- No audible autoplay before user interaction.
- Smooth transitions between background tracks.
- Manual music controls and favourite songs.

## Data

- Keep content separate from presentation.
- Use structured editable files.
- The future database will use Supabase.
- Personal journals should be editable and private.
- Include backup and export functionality.

## Development Rules

- Use strict TypeScript.
- Avoid unnecessary dependencies.
- Follow the installed UI/UX Pro Max skill (`ui-ux-pro-max`).
- Follow the installed React Best Practices skill (`react-best-practices` / `vercel-react-best-practices`).
- Follow Web Design Guidelines (`web-design-guidelines`).
- Use the installed animation skills (`animate`, `choreograph`, `animation-performance`) when relevant.
- Avoid oversized components.
- Never delete `.agents` or `skills-lock.json`.
- Never overwrite user content without approval.
- Test actual browser behaviour.
- Check production builds before completion.

## Working Method

Build the project in small verified phases.

Before major implementation:

1. Inspect existing files.
2. Explain the proposed changes.
3. Give a short implementation plan.
4. Implement only the approved phase.
5. Test the result.
6. Report any unfinished work.
