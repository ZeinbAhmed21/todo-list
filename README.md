# Tasks

<p><img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&labelColor=2b2b2b&logo=html5&logoColor=white" alt="HTML5">
<img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&labelColor=2b2b2b&logo=css3&logoColor=white" alt="CSS3">
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&labelColor=2b2b2b&logo=javascript&logoColor=black" alt="JavaScript">
<img src="https://img.shields.io/badge/localStorage-4b5563?style=flat-square&labelColor=2b2b2b" alt="localStorage"></p>

A small to-do list that runs entirely in the browser. No account, no backend — every task is saved in `localStorage` on the device.

**Live:** https://zeinbahmed21.github.io/todo-list/

## What it does

- Add a task, click it to edit, click the box to mark it done, `×` to delete
- Filter by All / Active / Done, with live counts
- The flower button at the top right cycles four soft color palettes (rose, lilac, peach, mint) and remembers your pick
- Clear all completed tasks in one click
- Remembers your tasks after a reload
- Follows the system light/dark setting, and works down to phone width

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
