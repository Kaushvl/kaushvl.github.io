# kaushvl.github.io

Personal portfolio for Kaushal Shukla — AI engineer.

The whole site is **kOS**, a little phone you poke around in: lock screen → home screen → apps.
On desktop the phone sits on a desk with handwritten notes and quick links; on a real phone it takes over the screen.

| App | What it holds | URL |
| --- | --- | --- |
| Projects | work gallery + case studies | `/work/`, `/work/<slug>/` |
| Kaushal | contact card: bio, how I work, stack | `/about/` |
| Notes | writing (drafts) | `/writing/` |
| Settings | uses / tools, dark mode, reduce motion | `/uses/` |
| Career | jobs as wallet cards, impact as transactions | `/#career` |
| Messages | scripted chat with quick replies | `/#messages` |
| Terminal | interactive shell (`help`, `sudo hire kaushal`, …) | `/#terminal` |
| Tunes | ML-pun playlist (no audio) | `/#tunes` |
| Files | résumé download + jokes | `/#files` |

## Stack

Hand-written static site. No framework, no build step.

- HTML shells + one CSS file + two JS files
- Geist / Geist Mono / Caveat via Google Fonts
- Deployed via GitHub Pages

## Structure

```
index.html, about/, work/, work/<slug>/, writing/, uses/, 404.html
                        identical shells (only <title>/<meta> differ); the URL picks the app
css/phone.css           desk, phone frame, home screen, every app
js/content.js           ALL site copy: person, projects, jobs, posts, uses, chat, tracks
js/phone.js             kOS engine: router, lock/home screens, app renderers
images/                 portrait + resume PDF
```

## Run locally

```powershell
python -m http.server 5500
```

Then open <http://localhost:5500/>. (Unknown paths use `404.html` on GitHub Pages only.)

## Editing content

Everything visible lives in [js/content.js](js/content.js).

- **New project:** add an entry to `projects`. To give it its own URL, also copy any `work/<slug>/index.html` shell to `work/<new-slug>/index.html` and update its `<title>`/description. Entries with `noPage: true` open as a bottom sheet instead.
- **New job:** add to `jobs` (newest first). `tx` rows are `[title, detail, impact]`.
- **Theme:** stored in `localStorage` under `ks-theme`, toggled in Settings; falls back to `prefers-color-scheme`. Colour tokens are CSS variables at the top of [css/phone.css](css/phone.css).
