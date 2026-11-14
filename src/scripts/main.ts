/**
 * Page behaviours and animation.
 * Every block looks for its own markup, so the same script serves all pages:
 * the home page has the intro, hero, rolling numbers, marquee and app deck;
 * the inner pages only use navigation, reveals and the small pointer effects.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(sel),
];
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const DECK = '(min-width: 901px) and (min-height: 620px)';

/* Smooth scroll ----------------------------------------------------------- */
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.11 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* Navigation -------------------------------------------------------------- */
function initNav() {
  const nav = $('[data-nav]');
  const burger = $<HTMLButtonElement>('[data-burger]');
  const menu = $('[data-menu]');
  if (!nav) return;

  const setMenu = (open: boolean) => {
    if (!burger || !menu) return;
    burger.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    menu.toggleAttribute('inert', !open);
    nav.classList.toggle('is-open', open);
    root.style.overflow = open ? 'hidden' : '';
    if (open) lenis?.stop();
    else lenis?.start();
    const label = $('.sr-only', burger);
    if (label) label.textContent = (open ? label.dataset.close : label.dataset.open) ?? '';
  };
  burger?.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });
  matchMedia('(min-width: 901px)').addEventListener('change', () => setMenu(false));

  const onScroll = () => nav.classList.toggle('is-solid', window.scrollY > 24);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  // In-page links (the footer logo goes back to the top) follow the smooth scroll.
  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    const hash = link?.getAttribute('href');
    if (!hash || hash.length < 2) return;
    const target = hash === '#top' ? document.body : $(hash);
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(hash === '#top' ? 0 : target, { duration: 1.4 });
    else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  const progress = $('[data-progress]');
  if (progress && !reduce) {
    gsap.to(progress, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  }
}

/* Intro + hero ------------------------------------------------------------ */
function initHero() {
  const loader = $('[data-loader]');
  const hero = $('[data-hero]');

  if (reduce || !hero) {
    loader?.classList.add('is-done');
    root.classList.add('is-ready');
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  if (loader) {
    // The mark builds itself tile by tile, then the curtain leaves as a chevron.
    const order = ['.t-dot', '.t-violet', '.t-cyan', '.t-blue', '.t-amber', '.t-coral'];
    const tiles = order.map((sel) => $(sel, loader)!);
    const wipe = { x: -24 };
    const clip = () => {
      loader.style.clipPath = `polygon(${wipe.x}vw 0, 101vw 0, 101vw 100%, ${wipe.x}vw 100%, ${wipe.x + 24}vw 50%)`;
    };
    tl.from(tiles, {
      scale: 0,
      opacity: 0,
      transformOrigin: '50% 50%',
      duration: 0.5,
      stagger: 0.075,
      ease: 'back.out(2.4)',
    })
      .to($('.mark', loader), { scale: 1.25, duration: 0.5, ease: 'power2.in' }, '+=0.12')
      .to($('.mark', loader), { x: '70vw', duration: 0.6, ease: 'power3.in' }, '<0.1')
      .to(wipe, { x: 101, duration: 0.9, ease: 'power3.inOut', onUpdate: clip }, '<0.1')
      .add(() => root.classList.add('is-ready'), '<0.15')
      .add(() => loader.classList.add('is-done'));
  } else {
    root.classList.add('is-ready');
  }

  // Headline: lines rise out of their masks.
  const start = loader ? '-=0.75' : 0;
  const lines = $('[data-hero-lines]', hero);
  if (lines) {
    const split = SplitText.create(lines, { type: 'lines', mask: 'lines', linesClass: 'ln' });
    tl.from(split.lines, { yPercent: 115, rotate: 4, duration: 1.2, stagger: 0.1 }, start);
  }
  tl.from('[data-hero-em]', { yPercent: 115, rotate: 4, duration: 1.2 }, '<0.2')
    .from('[data-hero-fade]', { y: 28, opacity: 0, duration: 1.1, stagger: 0.09 }, '<0.15')
    .from('.nav__bar', { y: -24, opacity: 0, duration: 1 }, '<');

  // Leaving the hero: the copy lifts away, the orbit sinks and shrinks.
  const scrub = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
  gsap.to('[data-hero-copy]', { yPercent: -14, opacity: 0.2, ease: 'none', scrollTrigger: scrub });
  gsap.to('[data-orbit]', { yPercent: 14, scale: 0.86, ease: 'none', scrollTrigger: scrub });

  // The logo and the apps shift slightly with the pointer.
  const orbit = $('[data-orbit]');
  if (orbit && fine) {
    const layers = $$('[data-depth]', orbit).map((el) => ({ el, depth: Number(el.dataset.depth) || 0 }));
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      for (const { el, depth } of layers) {
        el.style.translate = `${(x * depth * 34).toFixed(1)}px ${(y * depth * 34).toFixed(1)}px`;
      }
    });
    hero.addEventListener('pointerleave', () => layers.forEach(({ el }) => (el.style.translate = '0px 0px')));
  }
}

/* Numbers: every digit rolls up to its value ------------------------------ */
function initFigures() {
  const figures = $$('[data-figure]');
  if (!figures.length || reduce) return;

  figures.forEach((figure) => {
    const strips = $$('.odo__strip', figure);
    const rule = $('.figure__rule', figure);
    const label = $('.figure__label', figure);
    // Start every column on its first "0"; the strip holds 0-9 twice, so each digit travels at least one full turn.
    // Positions are percentages of the strip (20 cells), so they survive a resize.
    gsap.set(strips, { y: 0, yPercent: 0 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: figure, start: 'top 82%', once: true } });
    if (rule) tl.from(rule, { scaleX: 0, duration: 1.2, ease: 'expo.out' }, 0);
    tl.to(
      strips,
      {
        yPercent: (_i, el: HTMLElement) => -(10 + Number(el.dataset.digit)) * 5,
        duration: 2.2,
        ease: 'expo.inOut',
        stagger: { each: 0.09, from: 'end' },
      },
      0,
    );
    tl.from($$('.odo__sep', figure), { opacity: 0, y: '0.3em', duration: 0.8, stagger: 0.08, ease: 'expo.out' }, 0.5);
    if (label) tl.from(label, { opacity: 0, x: 24, duration: 1, ease: 'expo.out' }, 0.9);
  });
}

/* Marquee: drifts on its own, speeds up with the scroll ------------------- */
function initMarquee() {
  if (reduce) return;
  const tweens = $$('[data-marquee-row]').map((row) => {
    const dir = Number(row.dataset.dir) || -1;
    return gsap.fromTo(
      row,
      { xPercent: dir < 0 ? 0 : -50 },
      { xPercent: dir < 0 ? -50 : 0, duration: 42, ease: 'none', repeat: -1 },
    );
  });
  if (!tweens.length) return;
  const speed = { v: 1 };
  const apply = () => tweens.forEach((t) => t.timeScale(speed.v));
  ScrollTrigger.create({
    trigger: '[data-marquee]',
    start: 'top bottom',
    end: 'bottom top',
    onUpdate(self) {
      const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 200, 10);
      gsap.to(speed, {
        v: boost,
        duration: 0.2,
        overwrite: true,
        onUpdate: apply,
        onComplete: () => gsap.to(speed, { v: 1, duration: 1.2, onUpdate: apply }),
      });
    },
  });
}

/* App deck ---------------------------------------------------------------- */
function initDeck() {
  const slabs = $$('[data-slab]');
  if (!slabs.length || reduce) return;

  slabs.forEach((slab) => {
    const icon = $('[data-slab-icon]', slab)!;
    const name = $('[data-slab-name]', slab)!;
    const copy = $$('.slab__copy > *', slab).filter((el) => el !== name);

    // The icon swings in as the card arrives…
    gsap.from(icon, {
      rotateY: -70,
      rotateZ: -14,
      scale: 0.55,
      xPercent: 30,
      ease: 'none',
      scrollTrigger: { trigger: slab, start: 'top 95%', end: 'top 15%', scrub: 0.6 },
    });
    // …and the name is set letter by letter.
    const split = SplitText.create(name, { type: 'chars', mask: 'chars' });
    const tl = gsap.timeline({ scrollTrigger: { trigger: slab, start: 'top 62%', once: true } });
    tl.from(split.chars, { yPercent: 110, duration: 0.9, stagger: 0.04, ease: 'expo.out' }).from(
      copy,
      { y: 30, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'expo.out' },
      0.15,
    );
  });

  // Desktop: each card sinks back and dims while the next one slides over it.
  gsap.matchMedia().add(DECK, () => {
    slabs.forEach((slab, i) => {
      const next = slabs[i + 1];
      if (!next) return;
      gsap.to($('[data-slab-card]', slab), {
        scale: 0.9,
        '--dim': 0.7,
        ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true },
      });
    });
  });
}

/* Sections ---------------------------------------------------------------- */
function initSections() {
  // Simple reveals (all pages)
  const reveals = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
    reveals.forEach((el) => {
      const index = [...(el.parentElement?.children ?? [])].indexOf(el);
      el.style.transitionDelay = `${Math.min(index, 4) * 80}ms`;
    });
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }
  if (reduce) return;

  // The statement lights up word by word as you read.
  $$('[data-words]').forEach((el) => {
    gsap.fromTo(
      $$('.w', el),
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 55%', scrub: 0.4 },
      },
    );
  });

  // Founders drift at different speeds.
  $$('.section--who .founder').forEach((el, i) => {
    gsap.fromTo(
      el,
      { y: 40 + i * 50 },
      { y: -20 - i * 30, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.5 } },
    );
  });

  // Call-to-action band: it scales in and the mark assembles.
  $$('[data-band]').forEach((band) => {
    const order = ['.t-dot', '.t-violet', '.t-cyan', '.t-blue', '.t-amber', '.t-coral'];
    const tiles = order.map((sel) => $(sel, band)).filter(Boolean);
    const tl = gsap.timeline({ scrollTrigger: { trigger: band, start: 'top 80%', once: true } });
    tl.from(band, { scale: 0.92, opacity: 0, y: 40, duration: 1.2, ease: 'expo.out' })
      .from(tiles, { scale: 0, opacity: 0, transformOrigin: '50% 50%', duration: 0.8, stagger: 0.09, ease: 'back.out(1.8)' }, 0.25)
      .from($$('h2, p, .btn', band), { y: 26, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out' }, 0.2);
  });

  // The footer logo rises from behind its edge.
  const footerLogo = $('[data-footer-logo]');
  if (footerLogo) {
    gsap.from($('.logo', footerLogo), {
      yPercent: 60,
      opacity: 0,
      duration: 1.5,
      ease: 'expo.out',
      scrollTrigger: { trigger: footerLogo, start: 'top 95%', once: true },
    });
  }
}

/* Pointer niceties -------------------------------------------------------- */
function initPointer() {
  if (reduce || !fine) return;

  // App icons lean towards the pointer.
  $$('[data-tilt]').forEach((card) => {
    const icon = $('.appcard__icon', card);
    if (!icon) return;
    card.addEventListener('pointermove', (e) => {
      const r = icon.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      card.style.setProperty('--ry', `${(x - 0.5) * 18}deg`);
      card.style.setProperty('--rx', `${(0.5 - y) * 18}deg`);
      card.style.setProperty('--gx', `${x * 100}%`);
      card.style.setProperty('--gy', `${y * 100}%`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--rx', '0deg');
    });
  });

  // Buttons pull slightly towards the pointer.
  $$('[data-magnetic]').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.22);
      y((e.clientY - (r.top + r.height / 2)) * 0.32);
    });
    el.addEventListener('pointerleave', () => {
      x(0);
      y(0);
    });
  });
}

/* Copy the contact address ------------------------------------------------ */
function initCopy() {
  const copy = $<HTMLButtonElement>('[data-copy]');
  if (!copy) return;
  const label = copy.textContent!.trim();
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy!);
      copy.textContent = copy.dataset.copied!;
      setTimeout(() => (copy.textContent = label), 2000);
    } catch {
      /* clipboard refused — the address is on the button right next to this one */
    }
  });
}

/* Boot -------------------------------------------------------------------- */
async function boot() {
  // Wait briefly for the fonts so line and letter splitting measure the real glyphs.
  await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 1500))]);
  initNav();
  initHero();
  initFigures();
  initMarquee();
  initDeck();
  initSections();
  initPointer();
  initCopy();
  addEventListener('load', () => ScrollTrigger.refresh());
}

boot();
