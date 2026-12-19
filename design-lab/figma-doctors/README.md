# Design lab: Doctors and quick-action tabs (from Figma)

This folder stands alone. It is **not linked to the lander**: nothing in `src/` imports it, and Next.js does not serve it. To see it, open `index.html` or `rail-in-hero.html` directly in a browser.

Source: Figma file `xxpNLb5Mylivb0Nx4Cq4cG` (Maya Hospital).

| Figma node | What it is | Here |
|---|---|---|
| `100:861` "Doctors" | 4 doctor cards on a navy field, plus a team line-up | `index.html` sections 1 and 2 |
| `112:2701` "Group 10" | 4 edge tabs (green, navy, blue, red) | `.rail` / `.tab` |
| `116:2737` | Chat bubble icon (WhatsApp tab) | `assets/icons/whatsapp-chat.svg` |
| `116:2718` | Calendar icon (Book tab) | `assets/icons/calendar.svg` |
| `116:2740` | Phone icon (Call tab) | `assets/icons/phone.svg` |
| `116:2736` | Siren icon (Emergency tab) | `assets/icons/emergency-siren.svg` |

## Files

- `index.html`, `styles.css`: the three components, restyled to the Maya theme.
- `rail-in-hero.html`: the tabs on a screenshot of the current hero, for context.
- `maya-theme.css`: a copy of `src/styles/maya-theme.css`, so this folder works on its own.
- `assets/photos/doctor-1..4.webp`: the four doctor cut-outs (transparent, 736px wide).
- `assets/icons/*.svg`: the four tab icons, exported from Figma as SVG.
- `assets/figma/`: untouched exports. Full-size cut-out PNGs, @2x renders of each node, the tab group SVG, and a render of the whole Doctors frame.
- `assets/context/lander-hero.webp`: a screenshot of the current hero. Its empty edge tab is painted out.

## What changed from Figma to fit the theme

- Tab colours: green `#08BC5C` and red `#E60000` are not in the palette. Tabs now use navy-800, navy-900 and navy-800, and Emergency uses blue-700, the colour of the hero's existing edge tab.
- The "XYZ DEPARTMENT" all-caps line was an eyebrow, so it is now a normal-case line under the name.
- Each card has two buttons, white "Book appointment" and outline "View profile", following the two-CTA rule.
- The team line-up sits on a department-card gradient with the approach band's soft circles, and has a centred title, a subtitle and two buttons.
- The doctor cards reuse the approach band's navy field and ellipse (`--maya-gradient-navy-field`, blue-700 at 40%).

## Placeholders

The doctor names, qualifications and experience in Figma are placeholders ("Dr. ABC Kumar", "P.hd in Yapping", "Oxford University"). They are shown here as dashed placeholders. Nobody is named until we know which photo belongs to which doctor.
