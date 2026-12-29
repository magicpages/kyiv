# Kyiv customization guide

Kyiv 3 needs no code for the things customers most often asked support for: contact details in the footer, switching sections off, button labels, the portrait shape and readable colours. This guide covers where each part of the site gets its content, the theme settings, and the CSS classes you can use to hide elements with code injection.

## Where the homepage gets its content

Each homepage section reads a page that carries an internal tag (a tag whose name starts with `#`). A section without its page doesn't show. The pages are ordinary Ghost pages, so you edit them in the Ghost editor; their URLs stay public.

| Section | Source | What the theme uses |
|---|---|---|
| Hero | page tagged `#hero` | The content: a heading (set words in italic in the editor and they show in the accent colour), a paragraph, and optionally a button card for a second button. The feature image and its alt text are the portrait. Without this page the hero shows the site title, the site description and the cover image, plus a link to the setup guide for whoever is setting up the site. |
| Topics strip | pages tagged `#features` | Their titles, each linking to its page, sorted by slug, at most 20 |
| "Is this you?" | page tagged `#audience` | Title as the heading, a numbered list as the items |
| Quote | pages tagged `#testimonials` | The featured one (or the first): content is the quote, title is the name |
| Services | page tagged `#services` | Title, custom excerpt, and one product card per service. Put the duration and price in bold in the product card's description. |
| Steps | page tagged `#steps` | Title, and a numbered list whose items start with the step name in bold |
| About | page with the slug `about` | Title, custom excerpt (300 characters at most), feature image |
| FAQ | page tagged `#faq` | Title, custom excerpt, toggle cards |
| Newsletter | | Only when *Post ending* is set to *Newsletter sign-up* and memberships are on |
| Posts | posts marked *Feature this post* | Up to three featured posts; without any, the three latest. Only when the site has posts |
| Closing section | settings `cta_title`, `cta_subtitle`, `cta_url`, `phone` | Shown with the page tagged `#contact` as a card beside it |
| Footer contact | page tagged `#contact` | First paragraph is the address. In the closing section's card, small headings (H3) become labels; the footer leaves them out |
| Footer note | page tagged `#footer-note` | A highlighted box above the footer's legal row, only if the page exists. Use it for holidays, a waiting list, or where to get help in an emergency |

The footer's practice line and the short name in the header come from the site title: `Name | Practice line | anything else`. A title without `|` is used whole. Social icons come from **Settings → General → Social accounts**. The footer's page list is the primary navigation; the legal row is the secondary navigation.

## A blog at /blog/

Out of the box, Ghost lists posts on the homepage's address, which Kyiv uses for the landing page. To move the posts to `/blog/`:

1. Upload `routes-kyiv.yaml` (in the theme zip and the repository) under **Settings → Labs → Beta features → Routes**, with **Upload file**. It replaces your current routes file.
2. Create a tag with the slug `blog`. Its name and description become the heading of the `/blog/` page.
3. Add that tag to your posts, last in the tag list so it doesn't become the primary tag. Ghost shows a 404 on `/blog/` while the tag has no posts.
4. Add `/blog/` to the navigation.

Posts then live at `/blog/post-name/`; Ghost redirects the old addresses.

## Theme settings

| Setting | What it does |
|---|---|
| Booking link (`cta_url`) and label (`cta_url_text`) | The booking button in the header, the hero, the closing section and the end of posts |
| Phone | Shown in the header and the closing section; leave empty to hide |
| Portrait shape | Arch, Rounded, Rectangle, Circle, or Original (no crop). Applies to the hero, About, page and author photos, and the booking box after posts |
| Background colour | The page colour. Every other colour is mixed from it and Ghost's accent colour |
| Closing title and text (`cta_title`, `cta_subtitle`) | The closing section on the homepage. The title is also the heading of the booking box after posts |
| About link label | The link under the About paragraph |
| Post ending | What follows a post: a booking box, a newsletter sign-up, or nothing |
| Share buttons | A share link under posts |

Fonts: Kyiv uses Fraunces for headings and DM Sans for text. A heading or body font chosen in **Settings → Design & branding → Customize → Brand** replaces them.

## Hiding elements with code injection

Add CSS under **Settings → Code Injection → Site Header**, wrapped in `<style>` tags.

| Class | Element |
|---|---|
| `.post-author` | Author name on posts |
| `.post-published-date` | Date on posts |
| `.theme-post-tags` | Tag on posts |
| `.theme-post-meta` | The whole author, tag, reading time and date line |
| `.theme-comments` | Comments on posts |
| `.theme-hero-cta` | The booking button in the hero |
| `.theme-cta` | Newsletter sign-up sections |
| `.theme-cta-bottom` | The closing section on the homepage |
| `.theme-footer` | The whole footer |
| `.theme-footer-copyright` | The © line in the footer |
| `.theme-pagination` | Pagination on archive pages |

Example, hiding the date and the comments:

```html
<style>
.post-published-date,
.theme-comments {
    display: none !important;
}
</style>
```
