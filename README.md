# Nyan Lin Maung — Portfolio

A responsive, single-page portfolio for **Nyan Lin Maung**, a 3rd-year ICT student.
Built with plain HTML, CSS, and JavaScript — no build tools or dependencies required.

## Profile

- **Live site:** <https://hlahlalay207221-gif.github.io/nyan-lin-maung-portfolio/>
- **GitHub profile:** <https://github.com/hlahlalay207221-gif>
- **Portfolio repository:** <https://github.com/hlahlalay207221-gif/nyan-lin-maung-portfolio>

## Sections

- **Navigation** — sticky navbar with mobile menu and active-section highlighting
- **Hero** — introduction, stats, and call-to-action buttons
- **Projects** — card grid of selected work
- **Skills** — grouped chips plus animated proficiency bars
- **Resume** — education timeline and a link to a printable CV
- **About** — short bio and quick facts
- **Contact / Social links** — mailto form, email, location, GitHub / LinkedIn / X / Instagram

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Main single-page site |
| `styles.css` | All styling, responsive rules, dark theme |
| `script.js` | Mobile menu, active nav, skill bars, contact form |
| `resume.html` | One-page printable resume with Print → Save as PDF |

## Run locally

Just open `index.html` in a browser, or serve the folder:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Personalize before publishing

Search for these placeholders and replace them with your real details:

- `hello@example.com` — email address
- `your-username` / `your-profile` — GitHub and LinkedIn URLs
- `Your city, your country` — location
- `University / Institute Name` — your school
- Project titles/descriptions — swap in your own work
- Skill percentages — set them to your real comfort level
- Social links marked `#` — add real URLs (or remove those cards)

## Publish to GitHub

Once GitHub CLI is authenticated:

```powershell
gh repo create nyan-lin-maung-portfolio --public --source=. --remote=origin --push
```

(Change `--public` to `--private` if you prefer.)
