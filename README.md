# Kyiv

Kyiv is a Ghost theme for practitioners who want bookings: therapists, coaches, consultants and small practices. Most Kyiv sites belong to people whose visitors want to know who they are, what they offer, where, at what price, and how to book. Kyiv puts that first.

![Desktop screenshot](assets/screenshot-desktop.png)

## What's on the homepage

1. A header with the booking button and, if set, the phone number
2. A hero with your headline, one sentence, the booking button and your portrait
3. A strip with your specialties
4. "Is this you?": the situations your visitors recognise
5. One client quote
6. Your services with duration and price, each with a booking button
7. How the first sessions work, step by step
8. About you
9. Frequently asked questions
10. A closing section with the booking button, your phone and your contact details
11. A footer with your address, social accounts, an optional note (holidays, a waiting list, emergency contacts) and your legal pages

Each section comes from a page you write in the Ghost editor, so there is nothing to code. A section without its page doesn't show. [CUSTOMIZATION.md](CUSTOMIZATION.md) lists which page feeds which section.

## Colour

Kyiv takes one colour from you: Ghost's accent colour (**Settings → Design & branding → Customize → Brand**). The theme mixes the light bands, the dark sections and the text shades from it with CSS, using fixed ratios that keep text readable whatever accent you pick. The page colour is a theme setting.

## Settings

Booking link and label, phone, portrait shape (arch, rounded, rectangle, circle or uncropped), page colour, closing title and text, About link label, what follows a post (booking box, newsletter sign-up or nothing), and share buttons. Details in [CUSTOMIZATION.md](CUSTOMIZATION.md).

## Languages

The theme's own text is translated into English, French, German, Spanish and Ukrainian (`uk`), in a formal register (vous, Sie, usted). Set the language under **Settings → General → Publication language**.

## Requirements and installation

Ghost 6.38 or later. Download `theme-kyiv.zip` from the [releases](https://github.com/magicpages/kyiv/releases) and upload it under **Settings → Design & branding → Change theme → Upload theme**. On Magic Pages, Kyiv is already available in your theme list.

Then set it up: [CUSTOMIZATION.md](CUSTOMIZATION.md) lists the pages each homepage section reads and the theme settings.

## Development

```bash
npm install
npm run dev      # rebuild CSS and JS on change
npm test         # build, then check the theme with gscan
npm run zip      # build and package dist/theme-kyiv.zip
```

Styles are Tailwind CSS (`assets/css/screen.css`, `tailwind.config.js`); fonts are self-hosted in `assets/fonts/` from Fontsource (latin and latin-ext).

### Quality checks

Kyiv uses [Theme QA](https://github.com/magicpages/theme-qa): it builds and zips the theme, runs static checks, starts Ghost in Docker with test content, and runs browser checks (pages load, console and network errors, layout at phone, tablet and desktop width, accessibility, keyboard use, Lighthouse). It needs Docker and Node 22.19 or later.

```bash
git clone https://github.com/magicpages/theme-qa ../theme-qa && (cd ../theme-qa && npm ci)
node ../theme-qa/bin/theme-qa.mjs run
```

CI runs the same checks through Theme QA's shared workflow (`.github/workflows/qa.yml`).

`theme-qa.config.mjs` adds the pages Kyiv's homepage sections read, and three profiles that together cover every portrait shape that changes the layout and every post ending. `qa/homepage.spec.mjs` checks the homepage sections, the booking path and those settings.

## Contributing

Bug reports, ideas and pull requests are welcome at <https://github.com/magicpages/kyiv>. [CONTRIBUTING.md](CONTRIBUTING.md) explains the setup and conventions; security problems go privately, as [SECURITY.md](SECURITY.md) describes. Changes are listed in [CHANGELOG.md](CHANGELOG.md).

## License

Kyiv is [MIT-licensed](LICENSE) © Magic Pages. The bundled fonts (Fraunces, DM Sans, DM Mono) are under the SIL Open Font License 1.1 and the social icons under the Apache License 2.0; see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

Ghost® is a registered trademark of the Ghost Foundation. Kyiv is not affiliated with or endorsed by the Ghost Foundation.
