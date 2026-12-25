# SysDesign RPG

Turn-based system design combat. Pick the right architecture trade-off to damage Incident Bosses and level mastery tracks.


## Animated prototype

[Pixel Quest](https://clarkngo.github.io/animation-styles/pixel-quest/) replays the Thundering Herd fight as a 16-bit battle, using that boss's own question cards, damage, heals and uptime penalties.

## Local

```bash
npm install
npm run dev
```

## Art direction

**Datacenter-dungeon:** same HD-2D pixel RPG style; arena and bosses use ops metaphors (racks, cables, incident creatures). See [`docs/design-decisions/datacenter-dungeon-art.md`](docs/design-decisions/datacenter-dungeon-art.md).

Retired art lives under [`src/assets/archive/`](src/assets/archive/) — never delete/replace assets without archiving first.

**Combat VFX:** hit, crit, hurt and defeat effects are [pixelfx](https://github.com/patch-gg/pixelfx) sprite sheets (MIT) in `src/assets/fx/`, played by `src/components/SpriteFx.tsx`. License and render commands: [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

**Process-flow cards:** order request-path hops (see [`docs/design-decisions/process-flow-learning.md`](docs/design-decisions/process-flow-learning.md)).

- Autosaves to **localStorage** after every action (works on GitHub Pages).
- **Export JSON** / **Import JSON** in the top bar to back up or move progress between browsers.
- **Reset** clears the current fight and mastery defaults.

## GitHub Pages

Production builds use base path `/sysdesign-rpg/` (repo name).

1. Repo **Settings → Pages → Source**: GitHub Actions.
2. Push to `main` (workflow: `.github/workflows/pages.yml`).
3. Site URL: `https://clarkngo.github.io/sysdesign-rpg/`

```bash
npm run build   # outputs dist/ with correct asset paths
npm run preview # local check of the production build
```
