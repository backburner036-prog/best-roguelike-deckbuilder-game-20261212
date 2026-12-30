# AGENTS.md — Wayang Deck

Built by AKAS — Aksara Labs (https://aksaralabs.xyz). MIT licensed.

## What this is
A roguelike deckbuilder behind the kelir shadow screen: 44 cards, 3 dalang archetypes, a branching 15-floor map, and the Gunungan boss on floor 15.

## Working here
- Read README.md first; it is the source of truth for how to run this.
- Run/verify: `python3 -m http.server 8000 --directory game`, then open http://127.0.0.1:8000/ in desktop Chrome.
- Keep changes small and honest: no invented features, demos, or metrics.
- Never commit secrets: no API keys, tokens, passwords, or private keys.
  Configuration belongs in environment variables or a local, git-ignored
  `.env` (see `.env.example` where present).
- Update CHANGELOG.md (Unreleased) and FAQ.md when behaviour or setup changes.
- CI must be green before merging.
