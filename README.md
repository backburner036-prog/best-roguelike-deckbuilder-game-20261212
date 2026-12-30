# Wayang Deck — 44 Cards, 3 Dalang Archetypes, One Gunungan Run

Docs: [FAQ](FAQ.md) · [AGENTS.md](AGENTS.md) · [CHANGELOG](CHANGELOG.md)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Wayang Deck — 44 Cards, 3 Dalang Archetypes, One Gunungan Run.**
A complete original roguelike deckbuilder behind the kelir shadow screen.
You are the dalang: climb a branching 15-floor map of fights, elites, rest
sites, batik markets, events and treasure, draft a deck that is different
every run, collect relics and potions, and face the Gunungan boss — the
Tree of Life itself — on floor 15.

## What is inside

- **44 unique cards** (attack / skill / power; starter, common, uncommon,
  rare), each upgradeable at rest sites, from Keris Strike to Final Lakon.
- **Lakon Chain**, the signature mechanic: every card belongs to a babak —
  Opener, War or Closer. Play them in story order and each chained card
  hits harder (+25% per link, shown live in the chain meter); break the
  order and the chain resets.
- **3 dalang archetypes** with different starter decks and HP: The Dalang,
  The Empu Smith, The Penari Dancer.
- **12 enemy types + 3 bosses** (Buta Brute, Leyak Shade, Rangda Acolyte,
  Wild Garuda, the Gunungan, the Raksasa King, Rangda Witch Queen), all
  with readable intent bubbles: attack, block, buff or debuff.
- **15-floor branching DAG map** (fight / elite / rest / shop / event /
  treasure / boss); elites drop relics, shops sell cards, relics and card
  removal, events force hard choices. The run always ends at the boss.
- **Full systems**: energy, block, Weak / Vulnerable / Strength / Poison,
  1-of-3 card draft after every fight, card upgrades, shop removal,
  10 relics, 3 potions, gold, seeded runs (`?seed=`), and memory — best
  floor, wins, and the foe that killed you returns wearing a ★ next run.
- **Nusantara look, drawn from scratch**: wayang kulit silhouettes, kelir
  screen with blencong lamp glow, gunungan boss, batik mega mendung arcs
  on every card, keris and gamelan card art. Synthesised gamelan audio
  with WebAudio — pentatonic metallophone and gong, no audio files.
- **Controls**: click cards then targets, keys 1–9 play cards, E ends the
  turn, M views the map. Static files only, no network requests.

## Run it

```sh
python3 -m http.server 8000 --directory game
# then open http://127.0.0.1:8000/ in desktop Chrome
```

## Source layout

- `game/index.html` — page shell and caption, loads the game module.
- `game/src/cards.js` — 44 cards, 10 relics, 3 potions, 3 archetypes.
- `game/src/enemies.js` — 12 enemy types + 3 bosses with intent cycles.
- `game/src/map.js` — branching 15-floor DAG map generation.
- `game/src/audio.js` — synthesised gamelan WebAudio.
- `game/src/render.js` — kelir stage, wayang silhouettes, cards, HUD, map.
- `game/src/main.js` — run/combat state, Lakon Chain, draft/shop/events,
  deterministic `?shot=` screenshot hooks and the autotest hook.

## License

MIT — see [LICENSE](LICENSE).

**Docs:** [Troubleshooting](docs/TROUBLESHOOTING.md)
