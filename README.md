# Viraj Parmar · Playable Portfolio

A portfolio you can play. Stage 1 is an AI gateway you keep running. Stage 2 is an eval lab where you check what the model says. The profile page shows the same work without playing.

It is a static site: no build step, no server code, no dependencies to install.

## What is in this folder

| File | What it is |
|---|---|
| `index.html` | The page: menu, profile and all on-screen text |
| `game.js` | The game code |
| `lib/` | three.js r128 and its post-processing files, served from this site |
| `fonts/` | Chakra Petch and Barlow, served from this site |
| `favicon.svg` | Tab icon |
| `vercel.json` | Security headers and caching rules for Vercel |
| `THIRD_PARTY.md` | Licenses for the library and fonts |

Nothing is loaded from another site. The page makes no network calls of its own.

## Run it on your computer

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` by double-click also works.

## Push to GitHub

Create an empty repository on GitHub first (no README, no .gitignore), then in this folder:

```bash
git init
git add .
git commit -m "Playable portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git push -u origin main
```

## Deploy on Vercel

1. On the Vercel dashboard, start a new project and import the GitHub repository.
2. Framework Preset: **Other**. (`vercel.json` already sets this.)
3. Leave the Build Command empty and do not set an Output Directory. Root Directory stays `./`.
4. Click **Deploy**.

Every later `git push` to `main` redeploys the site.

## After the first deploy, check these

- The menu loads with the 3D build site behind it, and **View Profile** opens.
- Stage 1 and Stage 2 both start, and Mexes speaks (browser voice).
- On a phone the profile opens directly, with a note that the game needs a keyboard and mouse.
- In the browser's developer tools, the Console shows no red errors. A "Refused to load" message there would mean the security policy in `vercel.json` is blocking something.

## Notes

- **Voice.** Mexes uses the browser's built-in voice. To use a voice service later, add a server function (for example `api/speak.js`) that holds the API key in a Vercel environment variable. Never put the key in `index.html` or `game.js`: everything in those files is public.
- **Security headers.** `vercel.json` only allows scripts, styles and fonts from this site, blocks other sites from framing the page, and turns off camera, microphone and location. If you add an outside service later, its address must be added to the `Content-Security-Policy` line.
- **What a visitor can read.** Any website's files are readable by its visitors. That includes the answers to the Stage 2 rooms and the code for the two archived modes, which are in `game.js`. There is no personal data in the files beyond what the profile page shows.
