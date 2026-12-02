# Tear-Off Christmas Calendar 2026

A cute tear-off advent-style calendar. Each day has a short Malayalam prayer. Pray it, tear off the page once that day has passed, and a piece of the Bethlehem picture (baby Jesus, Mary, Joseph, a cow and Santa) is revealed. Progress is saved in the browser with `localStorage`.

## Rules
- Each page shows one prayer. Pray it `goal` times (default 10) with the Pray button.
- A page for day D can be torn off only after day D has passed. The 25 December page can be torn on 25 December.
- You can pray today's prayer today and tear it off tomorrow. If you miss days, you can catch up by praying and tearing the old pages.

## Files
- `index.html` – the page and the picture
- `style.css` – the look
- `app.js` – tear, prayer counter, date lock, saving
- `prayers.js` – **edit this** to change the prayers, the year or the prayer count

## Run locally
Open `index.html` in a browser. To test the date lock, add `?testday=10` to the address (pretends today is 10 December).

## Publish
**GitHub:** create a new repository, then upload these files (Add file → Upload files) and commit.
**Vercel:** vercel.com → Add New → Project → import the GitHub repository → Deploy. No build settings are needed. It is a static site.
(Alternative: GitHub Pages → Settings → Pages → deploy from the `main` branch, root folder.)

## Contributing
Please have a Malayalam speaker review any prayer text before it is added to `prayers.js`. Pull requests that fix wording or add translations are welcome.
