# Nyan Lin Maung — Portfolio

A responsive, single-page portfolio for **Nyan Lin Maung**, a 3rd-year ICT student.
Built with plain HTML, CSS, and JavaScript — no build tools or framework required.

The visual style is adapted from the Figma design
[Crafting a Dynamic Portfolio Website](https://www.figma.com/design/EQFsWG1JmhPAtc95hbcegG/Crafting-a-Dynamic-Portfolio-Website-with-Figma.--Community-):
charcoal `#363636`, Poppins typography, oversized headings, abstract background art,
rounded cards, and hard shadows. Project cards are intentionally left as placeholders.

## Profile

- **Live site:** <https://hlahlalay207221-gif.github.io/nyan-lin-maung-portfolio/>
- **GitHub profile:** <https://github.com/hlahlalay207221-gif>
- **Portfolio repository:** <https://github.com/hlahlalay207221-gif/nyan-lin-maung-portfolio>
- **Email:** <hlahlalay207221@gmail.com>

## Sections

- **Navigation** — sticky navbar with mobile menu and active-section highlighting
- **Hero** — oversized name, intro, links, and arrow-down badge
- **Projects** — three labeled placeholders; add real work later
- **Skills** — two colored tool cards (design/frontend and development stack)
- **Resume** — education timeline plus a link to a printable CV
- **About** — gradient panel with a short introduction
- **Contact / Social links** — mailto form, Gmail address, GitHub / LinkedIn / Email

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Main single-page site |
| `styles.css` | Figma-inspired styling, responsive rules, print rules |
| `script.js` | Mobile menu, active nav, Gmail contact form, footer year |
| `resume.html` | One-page printable resume with Print → Save as PDF |
| `assets/` | Figma-exported background art, arrow icon, and social icons |

## Run locally

Open `index.html` in a browser, or serve the folder:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Still to personalize

- `Your city, your country` — location
- `University / Institute Name` — your school
- `linkedin.com/in/your-profile` — real LinkedIn URL
- `assets/social-1/2/3.png` — currently generic Figma circles; swap for real icons if you like
- Project placeholders — replace with real projects when ready

## Deploy

The site is deployed with GitHub Pages from the `main` branch:

<https://hlahlalay207221-gif.github.io/nyan-lin-maung-portfolio/>
