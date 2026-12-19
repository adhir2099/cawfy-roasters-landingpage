import { Dialog, Drawer } from './bootstrap.bundle.min.js';

const root = document.documentElement;
const themeButtons = document.querySelectorAll('[data-theme-toggle]');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');

function applyTheme(theme) {
  const isDark = theme === 'dark';
  root.dataset.theme = theme;
  root.dataset.bsTheme = theme;
  themeMeta?.setAttribute('content', isDark ? '#181210' : '#fffdf9');

  themeButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} theme`);
  });
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem('cawfy-theme');
} catch {}

applyTheme(savedTheme || (darkMedia.matches ? 'dark' : 'light'));

themeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('cawfy-theme', nextTheme);
    } catch {}
    applyTheme(nextTheme);
  });
});

darkMedia.addEventListener('change', (event) => {
  let hasStored = false;
  try {
    hasStored = Boolean(localStorage.getItem('cawfy-theme'));
  } catch {}
  if (!hasStored) {
    applyTheme(event.matches ? 'dark' : 'light');
  }
});

/* Responsive Navbar Drawer coordination
   -------------------------------------------------------------------------- */
const primaryNav = document.getElementById('primary-nav');
const navToggler = document.querySelector('.navbar-toggler');

if (primaryNav) {
  primaryNav.addEventListener('show.bs.drawer', () => {
    navToggler?.setAttribute('aria-expanded', 'true');
  });

  primaryNav.addEventListener('hidden.bs.drawer', () => {
    navToggler?.setAttribute('aria-expanded', 'false');
  });

  primaryNav.querySelectorAll('.nav-link[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (!primaryNav.open) return;
      const targetId = link.getAttribute('href');
      const targetEl = targetId ? document.querySelector(targetId) : null;
      if (!targetEl) return;

      event.preventDefault();
      Drawer.getOrCreateInstance(primaryNav).hide();
      requestAnimationFrame(() => {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', targetId);
      });
    });
  });

  primaryNav.querySelector('[data-bs-target="#menu-dialog"]')?.addEventListener('click', () => {
    if (primaryNav.open) {
      Drawer.getInstance(primaryNav)?.hide();
    }
  });

  window.matchMedia('(min-width: 1024px)').addEventListener('change', (event) => {
    if (event.matches && primaryNav.open) {
      Drawer.getInstance(primaryNav)?.hide();
    }
  });
}

/* Menu Dialog -> Pickup Inquiry Handoff & Topic Prefills
   -------------------------------------------------------------------------- */
const menuDialog = document.getElementById('menu-dialog');
const orderInquiryBtn = document.getElementById('order-inquiry-btn');
const topicSelect = document.getElementById('topic');
const contactSection = document.getElementById('contact');
const messageField = document.getElementById('message');

orderInquiryBtn?.addEventListener('click', () => {
  if (menuDialog?.open) {
    Dialog.getOrCreateInstance(menuDialog).hide();
  }
  if (topicSelect) {
    topicSelect.value = 'Order & Group Pickup';
  }
  requestAnimationFrame(() => {
    contactSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    messageField?.focus({ preventScroll: true });
  });
});

document.querySelectorAll('[data-prefill-topic]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const topic = trigger.getAttribute('data-prefill-topic');
    if (topic && topicSelect) {
      topicSelect.value = topic;
    }
  });
});

/* Journal Story Reader Dialog
   -------------------------------------------------------------------------- */
const JOURNAL_ARTICLES = {
  community: {
    tag: 'Community · 4 min read',
    title: 'The morning table: why coffee tastes better unhurried',
    image: 'assets/img/journal-community.webp',
    alt: 'Two stoneware cappuccinos with tulip latte art and flaky croissants on a sunlit wooden café table',
    paragraphs: [
      'Every weekday around 7:15 AM, the long oak table by our front window fills in the same quiet rhythm: an architect sketching margin notes beside a cortado, two neighbors trading weekend sourdough tips, and dog walkers pausing in the morning sun.',
      'When we opened Cawfy on Ember Lane in 2016, we intentionally skipped drive-through lanes and rushed counter barriers. Serving morning drinks in handmade stoneware slows the first ten minutes of the day just enough for flavor—and conversation—to register.',
      'Whether you stay for five quiet minutes over an espresso or settle in for an hour with a pour-over carafe, there is always an open chair waiting.'
    ]
  },
  pourover: {
    tag: 'Brewing guide · 3 min read',
    title: 'How to brew a brighter, sweeter pour-over at home',
    image: 'assets/img/journal-pourover.webp',
    alt: 'Matte-black gooseneck kettle pouring hot water over blooming coffee grounds in a glass V60 pour-over dripper',
    paragraphs: [
      'Start with a 1:16 ratio—20 grams of freshly ground coffee to 320 grams of filtered water heated to 94 °C (201 °F). Grind slightly finer than sea salt so water flows cleanly without stalling.',
      '1. The 45-second bloom: Pour 60 grams of water gently from the center outward until every ground is saturated. Letting trapped CO₂ escape unlocks natural florals and cane-sugar sweetness.',
      '2. Two steady pulses: At 0:45, pour in slow concentric spirals up to 200 grams. At 1:30, finish pouring to 320 grams and give the dripper one gentle swirl to level the coffee bed. Total drawdown should land between 2:45 and 3:10.'
    ]
  },
  origins: {
    tag: 'Origins · 5 min read',
    title: 'Following this season’s harvest to Huehuetenango',
    image: 'assets/img/journal-origins.webp',
    alt: 'Ripe crimson coffee cherries and sun-dried parchment beans in wooden drying trays overlooking misty Guatemalan mountains',
    paragraphs: [
      'Tucked high in western Guatemala’s non-volcanic limestone ridges, warm winds sweeping up from the Tehuantepec plain allow smallholder producers in Huehuetenango to cultivate Bourbon and Caturra up to 1,900 meters without frost.',
      'This spring’s lot comes from three neighboring family micromills that hand-pick ripe crimson cherries at peak brix, ferment for 28 hours in mountain spring water, and dry parchment slowly on raised timber beds for twelve days.',
      'In the roaster, we keep development light-medium to preserve crisp red-apple brightness layered over milk chocolate, toasted hazelnut, and panela sweetness.'
    ]
  }
};

const journalDialog = document.getElementById('journal-dialog');
const journalTagEl = document.getElementById('journal-dialog-tag');
const journalTitleEl = document.getElementById('journal-dialog-title');
const journalImgEl = document.getElementById('journal-dialog-image');
const journalContentEl = document.getElementById('journal-dialog-content');

document.querySelectorAll('[data-journal-open]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const key = trigger.getAttribute('data-journal-open');
    const article = key ? JOURNAL_ARTICLES[key] : null;
    if (!article || !journalDialog) return;

    if (journalTagEl) journalTagEl.textContent = article.tag;
    if (journalTitleEl) journalTitleEl.textContent = article.title;
    if (journalImgEl) {
      journalImgEl.src = article.image;
      journalImgEl.alt = article.alt;
    }
    if (journalContentEl) {
      journalContentEl.replaceChildren(
        ...article.paragraphs.map((text) => {
          const p = document.createElement('p');
          p.textContent = text;
          return p;
        })
      );
    }

    Dialog.getOrCreateInstance(journalDialog).show(trigger);
  });
});

/* Footer Year
   -------------------------------------------------------------------------- */
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

/* Below-the-Fold Scroll Reveal (Hero Excluded for Instant LCP)
   -------------------------------------------------------------------------- */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion && 'IntersectionObserver' in window) {
  const revealSelectors = [
    '.story-section .story-figure',
    '.story-section .lg\\:offset-1',
    '.section-heading',
    '.menu-card',
    '.visit-panel',
    '.journal-card',
    '.contact-section .lg\\:col-5',
    '.contact-form'
  ];

  const revealItems = document.querySelectorAll(revealSelectors.join(','));
  revealItems.forEach((item, index) => {
    item.classList.add('reveal');
    item.style.setProperty('--reveal-delay', `${(index % 4) * 55}ms`);
  });

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
  );

  revealItems.forEach((item) => observer.observe(item));
}

/* Contact Form Validation & Confirmation
   -------------------------------------------------------------------------- */
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const requiredFields = form.querySelectorAll('[required]');
  let firstInvalid = null;

  requiredFields.forEach((field) => {
    const valid = field.checkValidity();
    field.setAttribute('aria-invalid', String(!valid));
    if (!valid && !firstInvalid) {
      firstInvalid = field;
    }
  });

  if (!form.checkValidity()) {
    form.classList.add('was-validated');
    if (status) {
      status.textContent = 'Please fill in your name, a valid email address, and a short message.';
      status.className = 'form-status form-error mt-4 mb-0';
    }
    firstInvalid?.focus();
    return;
  }

  const senderName = document.getElementById('name')?.value.trim() || 'friend';
  const selectedTopic = topicSelect?.value || 'your inquiry';

  form.reset();
  form.classList.remove('was-validated');
  requiredFields.forEach((field) => field.removeAttribute('aria-invalid'));

  if (status) {
    status.textContent = `Thanks, ${senderName}! We received your ${selectedTopic.toLowerCase()} note and will reply within one business day.`;
    status.className = 'form-status form-success mt-4 mb-0';
  }
});
