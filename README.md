# Tasks

<p><img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&labelColor=2b2b2b&logo=html5&logoColor=white" alt="HTML5">
<img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&labelColor=2b2b2b&logo=css3&logoColor=white" alt="CSS3">
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&labelColor=2b2b2b&logo=javascript&logoColor=black" alt="JavaScript">
<img src="https://img.shields.io/badge/localStorage-4b5563?style=flat-square&labelColor=2b2b2b" alt="localStorage">
<img src="https://img.shields.io/badge/no%20dependencies-6b7280?style=flat-square&labelColor=2b2b2b" alt="No dependencies"></p>

<p align="center"><img src="docs/preview.png" alt="The Tasks app in the rose theme" width="620"></p>

A small to-do list that runs entirely in the browser.

**Live:** https://zeinbahmed21.github.io/tasks/ - a published build of this repo, hosted under the portfolio site. This repository is the source of truth for the code; the live copy is the same three files, pushed whenever they change.
 No account, no backend, no build step: every task is saved in `localStorage` on the device, so it is still there after a reload.

## What it does

- Add a task, click it to edit, click the box to mark it done, `×` to delete
- Filter by All / Active / Done, with live counts
- The flower button at the top right cycles four soft palettes (rose, lilac, peach, mint) and remembers your pick
- Clear all completed tasks in one click
- Remembers your tasks after a reload
- Follows the system light/dark setting, and works down to phone width
- Keyboard friendly: type, press `Enter` to add, `Esc` to cancel an edit

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure |
| `styles.css` | Layout, color tokens, dark mode |
| `app.js` | State, storage, rendering, editing |

## How it is built

One `state` object (tasks plus the current filter) and one `render()` pass. Any change saves to `localStorage` first and then re-renders from state, so the screen and the stored copy never drift apart. Themes are CSS custom properties on `html[data-theme]`, which is why a palette swap costs no JavaScript beyond setting the attribute.

## License

No license file yet. Read and learn from it; ask before reusing it in your own project.
