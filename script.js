/* ── TYPED HERO SUBTITLE ── */
const phrases = [
  'Aspiring Data Analyst',
  'Aspiring Data Scientist',
  'Aspiring ML Engineer',
  'Computer & Data Science student',
  'Turning data into insight',
  'Python · SQL · Statistics',
];

let phraseIndex = 0;
let charIndex   = 0;
let isDeleting  = false;
const typedEl   = document.querySelector('.typed-text');

function type() {
  if (!typedEl) return;

  const current = phrases[phraseIndex];

  if (!isDeleting) {
    typedEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(type, isDeleting ? 45 : 65);
}

type();


/* ── PHOTO LOADING STATE: shimmer until the image is ready ── */
const photoWrap = document.querySelector('.hero-image-wrap');
const photo     = photoWrap && photoWrap.querySelector('img');

if (photo) {
  const markLoaded = () => photoWrap.classList.add('is-loaded');
  if (photo.complete && photo.naturalWidth) markLoaded();
  else {
    photo.addEventListener('load', markLoaded, { once: true });
    photo.addEventListener('error', markLoaded, { once: true });   // never leave it shimmering
  }
}


/* ── EMAIL: also copy the address, and say so ── */
const copyStatus = document.querySelector('.copy-status');

document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;   // clipboard blocked: the mailto link still opens as normal
    }
    const label = btn.querySelector('.contact-btn-label');
    const original = label ? label.textContent : '';
    if (label) label.textContent = 'Copied ✓';
    btn.classList.add('is-copied');
    if (copyStatus) {
      copyStatus.textContent = `${text} copied to your clipboard`;
      copyStatus.classList.add('is-visible');
    }
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      if (label) label.textContent = original;
      btn.classList.remove('is-copied');
      if (copyStatus) copyStatus.classList.remove('is-visible');
    }, 2200);
  });
});


/* ── BACK TO TOP ── */
const backToTopBtn = document.getElementById('back-to-top');

// set while "Back to Top" carries the visitor up, so the Experience &
// Education lists don't spring open again as the page glides past them
let returningToTop = false;

if (backToTopBtn) {
  backToTopBtn.addEventListener('click', () => {
    closeLists();
    returningToTop = true;
    clearTimeout(backToTopBtn._done);
    backToTopBtn._done = setTimeout(() => { returningToTop = false; }, 3000);  // fallback
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ── SCROLL INDICATOR — hide after scrolling past hero ── */
const scrollIndicator = document.querySelector('.scroll-indicator');
const heroSection     = document.getElementById('welcome');

if (scrollIndicator && heroSection) {
  const heroObserver = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) {
        scrollIndicator.classList.add('hidden');
      } else {
        scrollIndicator.classList.remove('hidden');
      }
    },
    { threshold: 0.1 }
  );
  heroObserver.observe(heroSection);
}


const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


/* ── NAV: sliding pill that follows the active link ── */
const navWrap = document.querySelector('.nav-links');
let navIndicator = null;

if (navWrap) {
  navIndicator = document.createElement('span');
  navIndicator.className = 'nav-indicator';
  navIndicator.setAttribute('aria-hidden', 'true');
  navWrap.prepend(navIndicator);
  navWrap.classList.add('has-indicator');
}

function moveNavIndicator() {
  if (!navIndicator) return;
  const active = navWrap.querySelector('.nav-link.active');

  if (!active) {
    navIndicator.style.opacity = '0';
    return;
  }

  navIndicator.style.opacity = '1';
  navIndicator.style.width = `${active.offsetWidth}px`;
  navIndicator.style.transform = `translateX(${active.offsetLeft}px)`;

  // on phones the nav scrolls sideways — keep the active link in view
  if (navWrap.scrollWidth > navWrap.clientWidth) {
    navWrap.scrollTo({
      left: active.offsetLeft - navWrap.clientWidth / 2 + active.offsetWidth / 2,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }
}

window.addEventListener('resize', moveNavIndicator);

let navClickLock = null;
document.querySelectorAll('.nav-link[data-section]').forEach((link) => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach((l) => l.classList.toggle('active', l === link));
    moveNavIndicator();
    // ignore section changes while the smooth scroll passes other sections
    clearTimeout(navClickLock);
    navClickLock = setTimeout(() => { navClickLock = null; }, 900);
  });
});


/* ── ACTIVE NAV LINK ON SCROLL ── */
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link[data-section]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    if (navClickLock) return;
    // Experience and Education sit side by side and can enter together:
    // light up the first one in reading order
    const entry = entries.find((e) => e.isIntersecting);
    if (!entry) return;
    navLinks.forEach((link) => {
      link.classList.toggle(
        'active',
        link.dataset.section === entry.target.id
      );
    });
    moveNavIndicator();
  },
  {
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0,
  }
);

sections.forEach((section) => sectionObserver.observe(section));


/* ── COUNT-UP NUMBERS (stats + CGPA) ── */
function countUp(el) {
  const raw      = el.dataset.count;
  const target   = parseFloat(raw);
  const decimals = (raw.split('.')[1] || '').length;
  const duration = 1400;
  const start    = performance.now();

  function tick(now) {
    const t     = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = (target * eased).toFixed(decimals);
    if (t < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}


/* ── STAGGER: give each child an index for its delay ── */
document.querySelectorAll('[data-stagger]').forEach((group) => {
  [...group.children].forEach((child, i) => child.style.setProperty('--i', i));
});


/* ── CASCADE: tags pop in one by one, after their card/row appears ── */
document.querySelectorAll('[data-cascade]').forEach((list) => {
  const item = list.closest('[data-stagger] > *');
  const base = item ? (parseInt(item.style.getPropertyValue('--i') || '0', 10) * 110 + 380) : 250;
  [...list.children].forEach((child, i) => {
    child.style.setProperty('--d', `${base + i * 45}ms`);
  });
});


/* ── DETAILS: smooth open, auto-open in view, auto-close once scrolled past ── */
const detailsEls = document.querySelectorAll('.timeline-details');

detailsEls.forEach((details) => {
  details.querySelectorAll('li').forEach((li, i) => li.style.setProperty('--i', i));

  // once a visitor opens/closes a list themselves, stop managing it
  const summary = details.querySelector('summary');
  if (summary) {
    summary.addEventListener('click', () => {
      details.dataset.manual = 'true';
      clearTimeout(details._autoTimer);
    });
  }

  details.addEventListener('toggle', () => {
    updateTimelines();
    if (!details.open) return;
    const list = details.querySelector('ul');
    if (list) list.style.setProperty('--h', `${list.scrollHeight}px`);

    // restart the opening animation
    details.classList.remove('opening');
    void details.offsetWidth;
    details.classList.add('opening');
    clearTimeout(details._openTimer);
    details._openTimer = setTimeout(() => details.classList.remove('opening'), 1400);
  });
});

// the auto-opened lists close only when the visitor clicks "Back to Top"
// (lists the visitor opened or closed themselves are left as they are)
function closeLists() {
  detailsEls.forEach((details) => {
    if (!details.open || details.dataset.manual) return;
    clearTimeout(details._autoTimer);
    details.open = false;
  });
}

// opens when the list reaches the upper ~70% of the screen
const detailsOpenObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const details = entry.target;
      if (details.dataset.manual || returningToTop) return;

      clearTimeout(details._autoTimer);
      if (entry.isIntersecting && !details.open) {
        // first time: wait for the card's own entrance animation
        const wait = reduceMotion ? 0 : (details.dataset.seen ? 150 : 650);
        details.dataset.seen = 'true';
        details._autoTimer = setTimeout(() => { details.open = true; }, wait);
      }
    });
  },
  { rootMargin: '0px 0px -30% 0px', threshold: 0 }
);

detailsEls.forEach((details) => detailsOpenObserver.observe(details));


/* ── TIMELINE: a diamond travels down the line as you scroll ── */
const DOT_CENTER = 23;   // .timeline-dot top (16px) + half its size (7px)
const timelines = [...document.querySelectorAll('.timeline')].map((timeline) => {
  const fill = document.createElement('span');
  fill.className = 'timeline-fill';
  const runner = document.createElement('span');
  runner.className = 'timeline-runner';
  fill.setAttribute('aria-hidden', 'true');
  runner.setAttribute('aria-hidden', 'true');
  timeline.prepend(fill, runner);
  return { timeline, fill, runner, dots: [...timeline.querySelectorAll('.timeline-dot')] };
});

function updateTimelines() {
  const anchor = window.innerHeight * 0.5;   // the runner follows the middle of the screen

  timelines.forEach(({ timeline, fill, runner, dots }) => {
    const rect  = timeline.getBoundingClientRect();
    const start = DOT_CENTER;
    const end   = Math.max(start, timeline.offsetHeight - 8);
    const y     = Math.min(Math.max(anchor - rect.top, start), end);

    runner.style.transform = `translateY(${y - 7}px) rotate(45deg)`;
    fill.style.height = `${y - start}px`;

    dots.forEach((dot) => {
      const dotY = dot.parentElement.offsetTop + DOT_CENTER;
      dot.classList.toggle('passed', y >= dotY - 1);
    });
  });
}

let timelineTicking = false;
function requestTimelineUpdate() {
  if (timelineTicking) return;
  timelineTicking = true;
  requestAnimationFrame(() => {
    timelineTicking = false;
    updateTimelines();
  });
}

window.addEventListener('scroll', requestTimelineUpdate, { passive: true });
window.addEventListener('resize', requestTimelineUpdate);
updateTimelines();


/* ── SCROLL-TRIGGERED FADE-IN ── */
const fadeEls = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (!reduceMotion) {
          entry.target.querySelectorAll('[data-count]').forEach(countUp);
        }
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

fadeEls.forEach((el) => fadeObserver.observe(el));


/* ── PROJECTS: flip cards ──
   Hover or keyboard focus turns a card over (CSS). Touch screens have no
   hover, so there a tap on the card turns it over, and a second tap turns it
   back. Taps on the links on the back still open the links. */
const filterBtns   = document.querySelectorAll('.filter-btn');
const projectCards = [...document.querySelectorAll('.project-card[data-category]')];
const filterStatus = document.querySelector('.filter-status');
const canHover     = window.matchMedia('(hover: hover)').matches;

if (!canHover) {
  projectCards.forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const flipped = card.classList.toggle('is-flipped');
      // only one card turned over at a time
      if (flipped) projectCards.forEach((other) => other !== card && other.classList.remove('is-flipped'));
    });
  });
}

// filtering: the chosen cards flip in from their edge
function applyFilter(filter) {
  const matches = (card) => filter === 'all' || card.dataset.category === filter;
  let shown = 0;
  projectCards.forEach((card) => {
    card.getAnimations().forEach((a) => a.cancel());
    card.classList.remove('is-flipped');
    card.hidden = !matches(card);
    if (card.hidden || reduceMotion) return;
    card.animate(
      [
        { opacity: 0, transform: 'perspective(1200px) rotateY(-90deg)' },
        { opacity: 1, transform: 'perspective(1200px) rotateY(0deg)' },
      ],
      { duration: 650, delay: shown++ * 80, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' }
    );
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;

    filterBtns.forEach((b) => {
      const on = b === btn;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });

    applyFilter(filter);

    if (filterStatus) {
      const shown = projectCards.filter((c) => filter === 'all' || c.dataset.category === filter).length;
      filterStatus.textContent = `Showing ${shown} project${shown === 1 ? '' : 's'}`;
    }
  });
});


/* ── GET IN TOUCH ── */
const contactCard = document.querySelector('.contact-card');

if (contactCard) {
  // heading: wrap each word so it can rise in from behind a mask
  const heading = contactCard.querySelector('.section-heading');
  if (heading) {
    const words = heading.textContent.trim().split(/\s+/);
    heading.setAttribute('aria-label', words.join(' '));
    heading.innerHTML = words
      .map((w, i) => `<span class="word" aria-hidden="true"><span style="--w:${i}">${w.replace(/&/g, '&amp;')}</span></span>`)
      .join(' ');
  }

  if (!reduceMotion) {
    // magnetic buttons: lean a little toward the pointer
    contactCard.querySelectorAll('.contact-btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty('--pull-x', `${(e.clientX - (r.left + r.width / 2)) * 0.25}px`);
        btn.style.setProperty('--pull-y', `${(e.clientY - (r.top + r.height / 2)) * 0.35}px`);
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.removeProperty('--pull-x');
        btn.style.removeProperty('--pull-y');
      });
    });
  }
}


/* ── ACHIEVEMENTS: card spread ──
   The toggle (a checkbox) does the work in CSS. The script:
   - measures where each card has to move to land on the pile (the middle
     column of the first row), so the pile works for any number of cards;
   - shrinks the grid to the pile's height while stacked, so there is no
     empty space below it, and grows it back when the cards spread;
   - spreads the pile when it is clicked;
   - switches off the cards hidden under the top one, so keyboard focus
     can't land on them. */
const certSpread  = document.querySelector('.cert-spread');
const spreadInput = document.querySelector('.spread-toggle-input');
const certGrid    = document.querySelector('.cert-spread .certs-grid');
const certCards   = [...document.querySelectorAll('.cert-spread .cert-card')];
const wideCerts   = window.matchMedia('(min-width: 821px)');

function measureCertPile() {
  if (!wideCerts.matches) {
    certGrid.style.height = '';
    certCards.forEach((card) => {
      card.style.removeProperty('--pile-x');
      card.style.removeProperty('--pile-y');
      card.style.zIndex = '';
    });
    return;
  }

  // the pile sits where the second card is laid out: first row, middle column
  const target = certCards[Math.min(1, certCards.length - 1)];
  let pileH = 0;
  let fullH = 0;
  certCards.forEach((card, i) => {
    // offsets come from the layout, so the cards' own transforms don't skew them
    card.style.setProperty('--pile-x', `${target.offsetLeft - card.offsetLeft}px`);
    card.style.setProperty('--pile-y', `${target.offsetTop - card.offsetTop}px`);
    card.style.zIndex = String(certCards.length - i);
    pileH = Math.max(pileH, target.offsetTop + card.offsetHeight);
    fullH = Math.max(fullH, card.offsetTop + card.offsetHeight);
  });
  const padBottom = parseFloat(getComputedStyle(certGrid).paddingBottom) || 0;
  certGrid.dataset.pileH = pileH + padBottom;
  certGrid.dataset.fullH = fullH + padBottom;
}

function syncCertSpread() {
  const stackedNow = wideCerts.matches && !spreadInput.checked;
  certCards.forEach((card, i) => { card.inert = stackedNow && i > 0; });
  if (wideCerts.matches) {
    certGrid.style.height = `${stackedNow ? certGrid.dataset.pileH : certGrid.dataset.fullH}px`;
  }
}

function refreshCertSpread() {
  // measure with the grid at its natural height, then set it again
  certGrid.style.transition = 'none';
  certGrid.style.height = '';
  measureCertPile();
  syncCertSpread();
  void certGrid.offsetHeight;
  certGrid.style.transition = '';
}

if (certSpread && spreadInput && certGrid) {
  spreadInput.addEventListener('change', syncCertSpread);
  wideCerts.addEventListener('change', refreshCertSpread);
  certGrid.addEventListener('click', (e) => {
    if (!wideCerts.matches || spreadInput.checked || e.target.closest('a')) return;
    spreadInput.checked = true;
    syncCertSpread();
  });

  let certResizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(certResizeTimer);
    certResizeTimer = setTimeout(refreshCertSpread, 150);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refreshCertSpread);
  window.addEventListener('load', refreshCertSpread);
  refreshCertSpread();
}


/* ── SCROLL PROGRESS + PARALLAX ── */
const progressBar   = document.querySelector('.scroll-progress');
const parallaxEls   = document.querySelectorAll('.hero-visual');
let glideTicking = false;

function updateGlide() {
  glideTicking = false;
  if (returningToTop && window.scrollY <= 2) returningToTop = false;   // arrived at the top
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) {
    progressBar.style.setProperty('--progress', max > 0 ? (window.scrollY / max).toFixed(4) : 0);
  }
  if (reduceMotion) return;
  const mid = window.innerHeight / 2;
  parallaxEls.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
    // distance of the element's centre from the middle of the screen
    const limit = Math.min(mid, 400);   // circles never wander more than ~50px
    const shift = Math.max(-limit, Math.min(limit, r.top + r.height / 2 - mid));
    el.style.setProperty('--shift', Math.round(shift));
  });
}

function requestGlide() {
  if (!glideTicking) {
    glideTicking = true;
    requestAnimationFrame(updateGlide);
  }
}

window.addEventListener('scroll', requestGlide, { passive: true });
window.addEventListener('resize', requestGlide);
updateGlide();


/* ── SMOOTH SCROLL for all anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});
