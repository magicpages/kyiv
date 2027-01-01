# Changelog

## Unreleased

## 3.0.1

### Changed

- The homepage no longer has the scrolling strip of `#features` page titles. Its links were hard to read and hard to click while they moved, and it kept moving while a keyboard user tabbed through them, since it only paused under the mouse. Pages tagged `#features` stay published; Kyiv no longer lists them.
- The header and hero on the homepage sit on the paper tone, so the first section below starts on the page colour.

## 3.0.0

Kyiv 3 is a redesign for practitioners who want bookings. It keeps the theme's purpose and changes how the homepage is built, so existing sites need some setup after updating.

### Breaking changes

- Requires Ghost 6.38 or later (for the `{{#social_accounts}}` helper).
- Homepage sections come from pages with internal tags instead of theme settings: `#hero`, `#audience`, `#services`, `#steps`, `#faq`, `#contact` and `#footer-note`, next to the existing `#features`, `#testimonials` and the `about` page. A section without its page doesn't show. [CUSTOMIZATION.md](./CUSTOMIZATION.md) lists what each page feeds.
- Removed settings, whose saved values are lost: `hero_title`, `hero_subtitle`, `hero_image`, `hero_image_alt_text`, `about_image_alt_text`, `text_color`, `features_title`, `features_subtitle`, `testimonials_title`, `newsletter_title`, `newsletter_subtitle`, `blog_title`.
- New fonts: Fraunces, DM Sans and DM Mono replace Abril Fatface and Lato. A custom font set in Ghost Admin still takes precedence.
- The Ukrainian translation file is now `uk.json`, the language code Ghost uses.

### New

- Booking button in the header, the hero, the services, the closing section and the end of posts, from `cta_url` and `cta_url_text`.
- `phone`: shown in the header and the closing section.
- `portrait_shape`: arch, rounded, rectangle, circle, or the original image without a crop.
- `post_ending`: a booking box, a newsletter sign-up, or nothing.
- The homepage shows your featured posts, or the latest ones when none are featured.
- A fresh homepage links to the setup guide until you create a `#hero` page.
- Services from Ghost product cards, laid out as rows with price and button.
- FAQ from toggle cards; steps and "is this you" from numbered lists.
- Footer with contact details, social accounts, an optional highlighted note and the secondary navigation as legal links. The short name comes from the site title before the first `|`.
- One accent colour drives the palette. Text on accent backgrounds stays readable whatever colour you pick.

### Fixed

- Translations in a formal register for French, German and Spanish, and keys that showed in English everywhere.
- A skip link, Escape closes the mobile menu, visible focus on card controls, and contrast that passes WCAG AA.
- Post headers show the feature image in full colour instead of darkening it.

Earlier versions are tagged in the repository (`v2.2.0` and before).
