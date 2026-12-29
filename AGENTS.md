# AGENTS.md

Guidance for coding agents and people working in this repository. `CLAUDE.md` is a symlink to this file; edit this one.

Kyiv is an MIT-licensed Ghost theme by [Magic Pages](https://www.magicpages.co) for practitioners who want bookings. [README.md](./README.md) describes it, [CONTRIBUTING.md](./CONTRIBUTING.md) holds the conventions, and [CUSTOMIZATION.md](./CUSTOMIZATION.md) says which page or setting feeds each part of the site. Read CONTRIBUTING before changing code.

## Agent workflow

### Checks

```bash
npm run lint
npm test          # build + gscan, no errors and no warnings
npm run zip
node ../theme-qa/bin/theme-qa.mjs run    # needs Docker; see CONTRIBUTING.md
```

CI: `.github/workflows/ci.yml` (lint, gscan, build drift, zip) and `.github/workflows/qa.yml` (Theme QA's shared workflow, with visual review on pull requests). Both gate.

### Branches

Base branch `main`. Prefixes: `fix/`, `feat/`, `chore/`, `docs/`.

### Review focus

- `assets/built/` must match a fresh `npm run build`.
- Every visible string goes through `{{t}}` and exists in all five locale files, formal register.
- Removing or renaming a key in `config.custom` loses customer data: major version, `removedSettings` in `theme-qa.config.mjs`, and a CHANGELOG entry.
- Colours only through the `--color-*` variables; no hard-coded brand colours.
- Card overrides are scoped to `#main`, because Ghost's card CSS loads after the theme's.

### Shipping

Nothing deploys on merge. To release: bump `version` in package.json, rename **Unreleased** in CHANGELOG.md to the version, merge, then push the tag `vX.Y.Z`. `.github/workflows/release.yml` builds the zip and creates the GitHub release with that CHANGELOG section as notes. Magic Pages rolls theme updates out to customer sites separately.

## Rules

- No AI attribution in commits, pull requests, code comments or docs.
- Bundled third-party files (fonts, icons) need their licence in `licenses/` and an entry in `THIRD-PARTY-NOTICES.md`.
- Ghost® is a registered trademark of the Ghost Foundation; never name things in a way that implies endorsement.
