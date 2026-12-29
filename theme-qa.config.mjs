// Test setup for @magicpages/theme-qa: https://github.com/magicpages/theme-qa
//
// On top of the shared base content, Kyiv's homepage needs the pages its
// sections read: pages with the internal tags #hero, #audience, #services,
// #steps, #testimonials, #faq, #contact, #footer-note and #features, plus the page
// with the slug "about". CUSTOMIZATION.md documents what each one feeds.

export default {
  // Kyiv 3.0.0 replaces these settings with pages, translated strings and the
  // accent colour; CUSTOMIZATION.md says where each now comes from.
  removedSettings: [
    'text_color',
    'hero_title',
    'hero_subtitle',
    'hero_image',
    'hero_image_alt_text',
    'about_image_alt_text',
    'features_title',
    'features_subtitle',
    'testimonials_title',
    'newsletter_title',
    'newsletter_subtitle',
    'blog_title',
  ],

  async seed({ page, custom, cards, media, url, api }) {
    const { heading, text, paragraph, list, product, toggle, button } = cards;

    await custom({
      cta_url: '/contact/',
      cta_url_text: 'Book a session',
      phone: '+44 20 7946 0000',
      cta_title: 'Do you feel I could help you?',
      cta_subtitle: 'Fill in the booking form or call me.',
      about_url_text: 'My story',
    });

    await page({
      title: 'Home',
      slug: 'kyiv-hero',
      tags: ['#hero'],
      featureImage: { src: media.images.portrait.src, alt: 'The practitioner in her practice' },
      cards: [
        heading([text('Sleep better. '), text('Find your calm again.', { italic: true })], 1),
        paragraph(
          'I see children and adults at my practice for attention problems, sleep problems and burnout.',
        ),
        button({ text: 'How it works', url: '#steps', alignment: 'left' }),
      ],
    });

    await page({
      title: 'You’re in the right place if…',
      slug: 'kyiv-audience',
      tags: ['#audience'],
      cards: [
        list(
          [
            'It takes you hours to fall asleep, or you wake up in the night.',
            'Your child struggles to concentrate, at school and at home.',
            'Anxiety and rumination take up all the space.',
            'You can feel burnout coming, or you’re only just getting out of it.',
            'You live with ADHD and are looking for practical tools.',
            'Not sure yet whether this is for you? Let’s talk.',
          ],
          { ordered: true },
        ),
      ],
    });

    await page({
      title: 'Three ways to start',
      slug: 'kyiv-services',
      tags: ['#services'],
      excerpt: 'Clear prices, agreed before the first session.',
      cards: [
        product({
          title: 'Initial assessment',
          description:
            'Interview, assessment and a protocol made for you.<br><strong>3 × 60 min · €200</strong>',
          buttonText: 'Book',
          url: '/contact/',
        }),
        product({
          title: 'Follow-up session',
          description: 'Targeted training for your goal.<br><strong>60 min · €60</strong>',
          buttonText: 'Book',
          url: '/contact/',
        }),
        product({
          title: 'A service with a much longer name than the others',
          description:
            'Long names wrap onto two lines without pushing the button off the row.<br><strong>about 60 min · €60</strong>',
          buttonText: 'Book',
          url: '/contact/',
        }),
      ],
    });

    await page({
      title: 'From first contact to your protocol',
      slug: 'kyiv-steps',
      tags: ['#steps'],
      cards: [
        list(
          [
            [
              text('Clinical interview', { bold: true }),
              ' We go over your situation and what you hope for.',
            ],
            [
              text('Symptom assessment', { bold: true }),
              ' A precise check-up to know where to work.',
            ],
            [
              text('Brain map', { bold: true }),
              ' A map of your brain activity to tailor the training.',
            ],
            [
              text('Results and protocol', { bold: true }),
              ' I explain the results and suggest a protocol.',
            ],
          ],
          { ordered: true },
        ),
      ],
    });

    // The base content already has a page with the slug "about"; give it what
    // Kyiv's About section reads: custom excerpt and a portrait.
    const [about] = (await api.get('/pages/slug/about/')).pages;
    await api.put(`/pages/${about.id}/`, {
      pages: [
        {
          updated_at: about.updated_at,
          custom_excerpt:
            'Fifteen years in communications, then sophrology, which I made my job in 2018.',
          feature_image: media.images.portrait.src,
          feature_image_alt: 'The practitioner',
        },
      ],
    });
    url('/about/', { id: 'about' });

    const quotes = [
      ['Domitille W.', 'She guided us to the right care, with real results.', true],
      ['Priscille P.', 'An excellent professional whom I recommend without reservation.', false],
    ];
    for (const [name, quote, featured] of quotes) {
      await page({ title: name, tags: ['#testimonials'], featured, cards: [paragraph(quote)] });
    }

    await page({
      title: 'Your questions, before you start',
      slug: 'kyiv-faq',
      tags: ['#faq'],
      excerpt: 'Another question? Call me or write to me.',
      cards: [
        toggle({
          heading: 'How do I book an appointment?',
          content: '<p>Use the contact form or call me.</p>',
        }),
        toggle({
          heading: 'Is it suitable for children?',
          content: '<p>Yes, I work with children as well as adults.</p>',
        }),
      ],
    });

    await page({
      title: 'The practice',
      slug: 'kyiv-contact-details',
      tags: ['#contact'],
      html:
        '<p>12 Example Street<br>Springfield</p>' +
        '<h3>Phone</h3><p>+44 20 7946 0000</p>' +
        '<h3>Hours</h3><p>By appointment</p>',
    });

    await page({
      title: 'Footer note',
      slug: 'kyiv-footer-note',
      tags: ['#footer-note'],
      cards: [
        paragraph(
          'The practice is closed from 24 December to 2 January. Bookings for January are open.',
        ),
      ],
    });

    for (const title of ['Neurofeedback', 'Biofeedback', 'Sophrology', 'Hypnosis']) {
      await page({
        title,
        tags: ['#features'],
        cards: [paragraph(`About ${title.toLowerCase()}.`)],
      });
    }

    await page({ title: 'Contact', slug: 'contact', cards: [paragraph('Call or write to book.')] });
    url('/contact/', { id: 'contact', screenshot: false });
  },

  // Each profile runs every browser check once. Together they cover every
  // portrait shape that changes the layout and every post ending.
  profiles: {
    default: {},
    'circle-newsletter': {
      custom: { portrait_shape: 'Circle', post_ending: 'Newsletter sign-up' },
    },
    'original-no-ending': {
      custom: { portrait_shape: 'Original (no crop)', post_ending: 'Nothing', phone: '' },
    },
  },

  // Lighthouse's heading-order audit counts the H4 headings inside Ghost's
  // product and toggle cards, which follow the section's H2 on the homepage.
  // That markup is Ghost's; the axe check (every page, every profile) still
  // has to pass in full.
  budgets: { accessibility: 0.98 },
};
