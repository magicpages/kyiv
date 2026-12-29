# Contributing to Kyiv

Thanks for helping make Kyiv better. This covers how to set up the theme, the conventions it follows, and how to send a change.

Issues and pull requests go to <https://github.com/magicpages/kyiv>.

## Local development

Kyiv is a plain Ghost theme. Any install of Ghost 6.38 or later works: [ghost-cli](https://ghost.org/docs/install/local/), a container, or a scratch site.

```bash
npm install         # build dependencies
npm run dev         # Vite in watch mode: rebuilds assets/built/ on change
npm run build       # one-off production build
npm run lint        # formatting checks, the same as CI
npm run format      # let Prettier fix CSS, JS, JSON and YAML
npm test            # build, then gscan against Ghost 6.x
npm run zip         # package dist/theme-kyiv.zip
```

Link or mount the repository into your Ghost's `content/themes/kyiv`, then activate it under **Settings → Design & branding → Change theme**. Ghost picks up `.hbs` changes on the next request in development mode; CSS and JS changes need `npm run dev` or `npm run build`.

**`assets/built/` is committed, and your pull request must include it.** Ghost can install a theme straight from a repository archive, which only contains tracked files. Run `npm run build` before committing any change to CSS, JS or templates (Tailwind scans the templates, so a new utility class is a CSS change). CI rebuilds and fails when the committed output doesn't match.

The homepage needs content to show anything: each section reads a page with an internal tag. [CUSTOMIZATION.md](./CUSTOMIZATION.md) lists them.

## Where things live

```
kyiv/
├── assets/
│   ├── css/screen.css     # Tailwind entry, colour system, component styles
│   ├── css/fonts.css      # @font-face rules for the self-hosted fonts
│   ├── js/main.js         # mobile menu, members form states
│   ├── fonts/             # woff2 sources (OFL, see THIRD-PARTY-NOTICES.md)
│   └── built/             # Vite output, committed
├── partials/              # header, footer, portrait, post card, closing section, icons
├── locales/               # en, de, es, fr, uk
├── home.hbs               # homepage sections, each from a tagged page
├── post.hbs / page.hbs / index.hbs / tag.hbs / author.hbs / blog.hbs / error*.hbs
├── qa/                    # Kyiv's own Theme QA checks
├── theme-qa.config.mjs    # Theme QA test content and profiles
└── package.json           # theme metadata, custom settings, scripts
```

## Conventions

**Formatting.** `.editorconfig` holds the rules and `npm run lint` checks them. Spaces only, LF line endings, a newline at the end of every file. Templates use 4-space indentation, everything else 2. CSS, JS, JSON and YAML are formatted by Prettier; templates aren't, because Prettier can't parse Ghost's partial syntax.

**Templates.** Use documented Ghost helpers only. Put a block in a partial once more than one template needs it. Wrap each template's content in `<main id="main">`: the skip link points there, and the card styles are scoped to it.

**CSS.** Tailwind utilities first; a real component goes into `screen.css`. Colours come from the `--color-*` variables, which are mixed from Ghost's accent colour and the background setting. Never hard-code a brand colour: the mix ratios are chosen so text stays readable with any accent. Respect the publisher's choices in Ghost Admin (accent colour, custom fonts).

**JavaScript.** Vanilla JS, no framework. Everything interactive works with the keyboard.

**Accessibility.** Keep the skip link and the visible focus outlines. Buttons whose text doesn't describe them need an `aria-label`.

**Translations.** Every string that isn't publisher content goes through `{{t "…"}}`. English is the source. Add new strings to every locale file, in the formal register (vous, Sie, usted). If you're not confident in a translation, use the English text and say so in the pull request.

**Custom settings.** Ghost stores a site's settings by key. Renaming or removing a key wipes what the customer saved, so it needs a major version and an entry in `removedSettings` in `theme-qa.config.mjs`. Ghost allows 20 settings; Kyiv uses 10.

## Checks

Before you open a pull request:

```bash
npm run lint
npm test           # gscan must report no errors and no warnings
npm run zip
```

CI runs those, plus [Theme QA](https://github.com/magicpages/theme-qa): a real Ghost in Docker with test content, then browser checks for every template in three settings profiles (page status, console errors, layout at phone, tablet and desktop width, accessibility, keyboard use, Lighthouse). To run it yourself you need Docker and Node 22.19 or later:

```bash
git clone https://github.com/magicpages/theme-qa ../theme-qa && (cd ../theme-qa && npm ci)
node ../theme-qa/bin/theme-qa.mjs run
```

If you change a homepage section or a setting, extend `qa/homepage.spec.mjs`.

## Sending a change

1. Fork the repository and branch off `main`.
2. Keep commits focused, with messages that say why.
3. Run the checks above.
4. Add a line under **Unreleased** in [CHANGELOG.md](./CHANGELOG.md) for anything a publisher would notice. Write it for a publisher who is about to update.
5. Open a pull request. The template asks for what changed and why, screenshots of visual changes, and whether existing sites are affected.

## Reporting a bug

Open an issue and pick **Bug report**. Include the Ghost and Kyiv versions, the steps to reproduce, what you expected, and a screenshot for anything visual. For security problems, follow [SECURITY.md](./SECURITY.md) instead.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](./LICENSE).
