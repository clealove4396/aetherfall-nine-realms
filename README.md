# AETHERFALL — Nine Realms · 苍穹坠落：九域

[![make.fun competition](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/clealove4396/aetherfall-nine-realms/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/clealove4396/aetherfall-nine-realms/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

Entered in make.fun's [best open world game](https://make.fun/bounty/best-open-world-game-20261224-0000)
competition (`best-open-world-game-20261224-0000`).

> **9 realms. 27 landmarks. 150 Aether Shards. 96 creatures. 13 quests. 1 Sky-Skiff. 1 Void Titan.**
> The sky broke. Nine realms drift apart. You are the shard-bearer — ride, fight and gather your way
> across a 7,200 × 5,400 open world to stitch the sky back together.

A complete, original, single-file open-world action RPG for the desktop browser.
**Zero dependencies, zero assets, works fully offline** — every sprite is drawn in Canvas 2D code,
every sound is synthesized live with WebAudio.

## ▶ Play

Open `game/index.html` in any desktop browser, or serve it locally:

```sh
node serve.ts        # then open http://localhost:8080
```

No build, no network. Progress auto-saves to `localStorage` (Save / New Game buttons, bottom-right).

## 🗺 The World

| # | Realm | Look & weather | Signature landmarks |
|---|-------|----------------|---------------------|
| 1 | Frostfall Peaks 霜落雪峰 | Snowfields, snowfall | ★ Frost Crown · Frozen Observatory · Glacier Gate |
| 2 | Crystal Highlands 水晶高地 | Violet crystal fields | ★ Prism Spire · Singing Stones · Skyfall Crater |
| 3 | Obsidian Volcano 黑曜火山 | Black rock, ashfall, lava cracks | ★ Magma Throne · Ashen Forge · Obsidian Gate |
| 4 | Azure Coast 蔚蓝海岸 | Teal shore, rain, palms | ★ Sunken Lighthouse · Coral Harbor · Tide Temple |
| 5 | Dawnspire Heartlands 晨尖王庭 | Green heartland, your home | ★ Dawnspire · Heroes' Plaza · Windmill Vale (spinning!) |
| 6 | Ember Desert 余烬沙漠 | Dunes, sandstorms, cacti | ★ Ember Pyramid · Oasis of Echoes · Dune Colossus |
| 7 | Verdant Wilds 翡翠荒野 | Deep jungle, rain, fireflies | ★ Eldertree · Firefly Hollow · Root Cathedral |
| 8 | Golden Savanna 黄金草原 | Gold grass, acacias | ★ Sunmane Totem · Mirage Wells · Thunder Mesa |
| 9 | Violet Void 紫虚之境 | Purple void, lightning storms | ★ Void Gate · Starfall Monolith · Titan's Maw |

- **Walkable & rideable everywhere**: roads link all 27 landmarks, rivers cross the map,
  and the golden quest route always draws your path across the world (also on the minimap).
- **Sky-Skiff vehicle**: press `E` beside the purple-gold skiff at spawn to ride it —
  ~2× foot speed, `Shift` boost, flame trail, and you can **ram enemies** for heavy damage.
- **Day/night cycle** (a day ≈ 12 real minutes): dawn/dusk tint, night darkness with
  warm lamp-glow around you and every landmark.
- **Regional weather**: snow in the north, rain on the coast and in the Wilds,
  sandstorms in the desert, ashfall on the volcano, lightning in the Void.
- **Living world**: 9 named NPCs with dialogue, 96 creatures of 9 species (Frost Wraiths,
  Crystal Golems, Magma Imps, Tide Serpents, Thorn Slimes, Sand Scorpions, Moss Brutes,
  Savanna Hyenas, Void Stalkers) that chase, bite and drop XP.

## ⚔ Gameplay

**13-quest main story chain** — talk, travel, collect, slay, and finally face the
**Void Titan** (650 HP crowned boss at Titan's Maw), then return to Dawnspire to become the Ninth Dawn.
After the ending, free-roam unlocks: hunt the remaining shards and landmarks.

- **Collect** 150 glowing Aether Shards ◆ (biased near landmarks and roads, so exploring pays).
- **Level up**: XP from quests, kills and shards → more HP and attack.
- **Combat**: aim with the mouse, click / `F` to fire aether blades; `Space` to dash through
  danger (i-frames); or ram foes at boost speed on the skiff.
- Death respawns you at Dawnspire with quest progress kept. Fair, never punishing.

### Controls

| Key | Action |
|-----|--------|
| `WASD` / arrows | Move |
| `Shift` | Sprint / skiff boost (stamina) |
| `Space` | Dash (invulnerable) |
| Mouse + Click / `F` | Aim & attack |
| `E` | Talk to NPC · mount/dismount Sky-Skiff · inspect landmark |
| `M` | Full world map (all 9 realms, 27 landmarks, your route) |
| Mouse wheel | Zoom camera |
| `P` / `Esc` | Pause |

## 📸 Screenshots

Real renders of the game in a browser, in `screenshots/` (first by name is the cover):

1. `1-spawn.jpg` — Dawnspire spawn: quest tracker, golden route, minimap, Sky-Skiff, Elder Mira.
2. `2-map.jpg` — full Nine Realms world map (`M`): 9 realms, roads, 27 landmarks, route.
3. `3-skiff.jpg` — Sky-Skiff boost into the Ember Desert, ramming a Sand Scorpion at the Oasis of Echoes.
4. `4-explore.jpg` — boosting south into the Violet Void: Void Gate portal, Starfall Monolith, golden route.

## 🛠 Tech notes

- `game/index.html` — the entire game: HTML + CSS HUD + Canvas 2D engine, no assets, no network.
- Deterministic seeded world generation (`mulberry32`, seed `20261227`): same world every load,
  and the pure core (regions / landmarks / quest state machine / world-gen) is DOM-free
  between `/*CORE_START*/` … `/*CORE_END*/` markers so it can be unit-tested in Node.
- Viewport culling for 2,600 decor items; devicePixelRatio-aware rendering; autosave every 6 s.
- Sound: WebAudio oscillator synth (pickup arpeggios, quest fanfare, skiff engine) — mute button included.
- `main.ts` — make.fun hand-in: copies `game/` + `screenshots/` to `/output`
  (`MAKEFUN_OUTPUT_DIR` locally) and writes `dossier.json` via `buildDossier`
  from `vendor/makefun-game.ts` (kit copy, unchanged).
- `serve.ts` — local static server for `game/`; `shots.json` — how each screenshot was taken.

## Numbers, honestly

7,200×5,400 world units · 9 realms · 27 named landmarks · 150 shards · 96 creatures + 1 boss ·
9 NPCs · 13 quests · 2,600 decor items · 3 rivers · full road network · day/night + 5 weather types ·
1 vehicle · 1 file · 0 dependencies · 0 network calls.

## License

MIT — see [LICENSE](LICENSE).
