# Humanizer

Paste any text (ChatGPT, Claude, your own draft) and get it back in my writing voice. **Rehumanize** gives a different rewrite each time: it sends the earlier attempts and asks for a new structure. Use ‹ › to go back to an earlier attempt. Nothing is saved.

The voice comes from `style/SKILL.md` and `style/examples.md` (copies of my `my-writing-style` skill). Edit those two files to tune the voice. Model: `claude-opus-5-5` (set in `prompt.js`).

## Offline version (no AI)

`offline/` is a second page that needs no AI and no API key. `offline/rules.js` turns the style guide into rules:
- swaps AI words for plain ones (leverage → use, crucial → important, delve into → deep dive into)
- drops filler, greetings and closing lines ("Certainly!", "I hope this helps")
- removes em dashes, semicolons, colons, markdown, emoji and quotes
- lowercases i, sentence starts and tech names, and drops apostrophes (dont, lets, whats)
- glues sentences with and / so / but / line breaks, and can add a small typo now and then

Code, URLs, file names, identifiers and numbers are never changed. Each Rehumanize uses a different joining style and different word picks.

Deployed with the rest, it lives at `/offline/`. Run the tests with `node --test offline/rules.test.mjs`. To tune it, add words to `WORDS` / `PHRASES` in `rules.js`.

## Deploy on Vercel (recommended)

1. Push this folder to a GitHub repo.
2. On vercel.com, click **Add New → Project**, import the repo and deploy (no build settings needed).
3. In **Settings → Environment Variables**, add:
   - `ANTHROPIC_API_KEY`: your key from console.anthropic.com
   - `APP_PASSCODE` (optional, but a good idea): any word. Without it, anyone with the URL can spend your API credits.
4. Redeploy. The page calls `/api/humanize`, so the key stays on the server.

## Deploy on GitHub Pages

1. Push to GitHub, then go to **Settings → Pages**, choose **Deploy from branch**, pick `main` and `/ (root)`.
2. GitHub Pages can't run the API function, so the page asks for your Anthropic API key and calls Anthropic straight from your browser. The key is kept only for that tab (sessionStorage).

## Run locally

- Static mode: `python3 -m http.server`, then open http://localhost:8000
- Vercel mode: `npm i && npx vercel dev` (with `ANTHROPIC_API_KEY` set)
