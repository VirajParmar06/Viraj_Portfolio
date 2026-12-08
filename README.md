# Playable Portfolio

My portfolio, in a fun way: a short game you play in the browser to get to know my work.

**Play it:** https://viraj-playable.vercel.app/

## What is in it

- **Stage 1: The Gateway.** First person. You cover an on-call shift and keep an AI gateway running through six failures and one outage. Each fix adds a part: ranked failover, per-user budgets, local OCR, prefetch, guardrails and a local fallback.
- **Stage 2: The Eval Lab.** Point and click. Three rooms, three checks: is the new model better, is the answer accurate, and is the feature safe to ship.
- **Profile.** The same work without playing: experience, skills and how each one maps to the game.
- **Side modes.** A 1v1 duel against a bot and two aim drills.

The game needs a keyboard and mouse. On a phone, the profile opens instead.

## The thinking behind it

**Why a game.** A resume tells you what I did. I wanted people to feel what the work is like: something breaks in production, you fix it, and the fix becomes a part of the system. Ten minutes of playing explains an AI gateway better than a paragraph about one.

**Why two stages.** My work has two halves, and so does shipping AI. Stage 1 is building: getting a system to stay up, stay fast and stay inside a budget. Stage 2 is evaluating: checking whether what it says is any good. A model can be built, but if it isn't checked properly it shouldn't ship. Building plus evaluation is what makes an AI safe and reliable.

**Why the stages are ordered that way.** Each Stage 1 failure needs a different fix, so by the end you have assembled the whole gateway yourself. Stage 2 then asks the next question three times, each one harder: is the new model better, is this answer accurate, is this feature safe to ship. Building happens once. Evaluation never stops, because next month there is a new model.

**Design rules I held to.**
- Nobody fails Stage 1. It is there to show the work, not to gate it.
- Mexes, the agent that guides you, never gives an answer. It only reacts to how you are doing.
- Every skill on the profile points to the place in the game where you can try it.
- If you can't or won't play, the profile page tells the same story in a minute.

**Engineering choices.** I built it the way I would build for a client: no framework it doesn't need, nothing loaded from other sites, no tracking, and a strict security policy. The same habits the game is about.

**What is next.** Stage 3: model training.

## Controls

| Action | Keys |
|---|---|
| Move | WASD or arrow keys |
| Shoot or choose | Left click |
| Crouch / jump | C / Space |
| Reload | R |
| AK-47 / knife / swap | 1 / 2 / Q or mouse wheel |
| Free the mouse | Esc |

## How it is built

- Plain HTML, CSS and JavaScript. No framework and no build step.
- [three.js](https://github.com/mrdoob/three.js) r128 for the 3D scenes.
- The library and the fonts are served from this site. Nothing is loaded from another site, and the page makes no network calls of its own.
- Security headers (content security policy, no framing, no camera, microphone or location) are set in `vercel.json`.
- The in-game voice uses the browser's built-in speech synthesis.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` directly also works.

## Files

| File | What it is |
|---|---|
| `index.html` | The page: menu, profile and all on-screen text |
| `game.js` | The game code |
| `lib/` | three.js r128 and its post-processing files |
| `fonts/` | Chakra Petch and Barlow |
| `favicon.svg` | Tab icon |
| `vercel.json` | Security headers and caching rules |
| `THIRD_PARTY.md` | Licenses for the library and fonts |

## License

The code in this repository is released under the [MIT License](LICENSE).

The portfolio content is not covered by that license. My name, the profile text, career details and project descriptions are © 2026 Viraj Parmar, all rights reserved.

Third-party files keep their own licenses. See [THIRD_PARTY.md](THIRD_PARTY.md).

## Contact

parmarsviraj@gmail.com
