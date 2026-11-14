import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { createTileField, type TileField } from './tiles';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const DECK = '(min-width: 961px) and (min-height: 640px)';

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(sel),
];

/* Smooth scroll ----------------------------------------------------------- */
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/** Document Y of an element — sticky deck cards report their stuck position, so resolve those by index. */
function documentY(el: HTMLElement) {
  if (el.matches('[data-app]') && getComputedStyle(el).position === 'sticky' && el.parentElement) {
    const siblings = [...el.parentElement.children] as HTMLElement[];
    const before = siblings.slice(0, siblings.indexOf(el)).reduce((sum, s) => sum + s.offsetHeight, 0);
    return el.parentElement.getBoundingClientRect().top + window.scrollY + before;
  }
  return el.getBoundingClientRect().top + window.scrollY;
}

function scrollToTarget(hash: string) {
  const target = hash === '#top' ? document.body : $(hash);
  if (!target) return false;
  const y = hash === '#top' ? 0 : documentY(target);
  if (lenis) lenis.scrollTo(y, { duration: 1.5 });
  else window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  return true;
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
    const label = burger.querySelector<HTMLElement>('.sr-only');
    if (label) label.textContent = (open ? label.dataset.close : label.dataset.open) ?? '';
    if (open) {
      lenis?.stop();
      nav.classList.remove('is-hidden');
    } else lenis?.start();
    document.documentElement.style.overflow = open ? 'hidden' : '';
  };
  burger?.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
  matchMedia('(min-width: 901px)').addEventListener('change', () => setMenu(false));

  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href')!;
    if (hash.length < 2) return;
    setMenu(false);
    if (scrollToTarget(hash)) {
      e.preventDefault();
      try {
        history.replaceState(null, '', hash === '#top' ? location.pathname : hash);
      } catch {
        /* sandboxed frames may refuse history changes — the scroll already happened */
      }
    }
  });

  // Remember an explicit language choice so the auto-redirect never overrides it.
  $$('[data-locale]').forEach((a) =>
    a.addEventListener('click', () => {
      try {
        localStorage.setItem('vik-locale', a.dataset.locale!);
      } catch {}
    }),
  );

  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate(self) {
      const y = self.scroll();
      nav.classList.toggle('is-solid', y > 24);
      const open = burger?.getAttribute('aria-expanded') === 'true';
      nav.classList.toggle('is-hidden', !open && y > 500 && self.direction === 1);
    },
  });

  const progress = $('[data-progress]');
  if (progress) {
    gsap.to(progress, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  }

  $$<HTMLAnchorElement>('[data-nav-link]').forEach((link) => {
    const section = $(link.getAttribute('href')!);
    if (!section) return;
    ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      end: 'bottom 50%',
      onToggle: (self) => link.classList.toggle('is-active', self.isActive),
    });
  });
}

/* Loader + hero ----------------------------------------------------------- */
function initHero() {
  const hero = $('[data-hero]');
  const canvas = $<HTMLCanvasElement>('[data-gl]');
  const loader = $('[data-loader]');
  const field: TileField | null = canvas ? createTileField(canvas, { animate: !reduce }) : null;

  if (reduce || !hero) {
    loader?.classList.add('is-done');
    if (field) field.intro = 1;
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

  if (loader) {
    const order = ['.t-dot', '.t-violet', '.t-cyan', '.t-blue', '.t-amber', '.t-coral'];
    const tiles = order.map((sel) => $(sel, loader)!);
    const pct = $('[data-loader-pct]', loader)!;
    const count = { v: 0 };
    const wipe = { x: -24 };
    const clip = () => {
      loader.style.clipPath = `polygon(${wipe.x}vw 0, 101vw 0, 101vw 100%, ${wipe.x}vw 100%, ${wipe.x + 24}vw 50%)`;
    };

    tl.from(tiles, {
      scale: 0,
      opacity: 0,
      transformOrigin: '50% 50%',
      duration: 0.55,
      stagger: 0.085,
      ease: 'back.out(2.2)',
    })
      .to(
        count,
        {
          v: 100,
          duration: 1.05,
          ease: 'power2.inOut',
          onUpdate: () => (pct.textContent = String(Math.round(count.v)).padStart(3, '0')),
        },
        0,
      )
      .to('.loader__mark', { x: '70vw', scale: 1.6, duration: 0.75, ease: 'power3.in' }, '+=0.05')
      .to('.loader__meta', { opacity: 0, duration: 0.3 }, '<')
      .to(wipe, { x: 101, duration: 0.95, ease: 'power3.inOut', onUpdate: clip }, '<0.12')
      .add(() => loader.classList.add('is-done'));
  }

  const start = loader ? '-=0.62' : 0;
  tl.from('[data-hero-line]', { yPercent: 112, duration: 1.3, stagger: 0.1 }, start)
    .from('[data-hero-fade]', { y: 26, opacity: 0, duration: 1.1, stagger: 0.07 }, '<0.3')
    .from('.nav__bar', { y: -28, opacity: 0, duration: 1.1 }, '<');
  if (field) tl.to(field, { intro: 1, duration: 2.4, ease: 'power2.out' }, '<-0.4');

  // Scrolling pushes the type up and fast-forwards the field.
  gsap.to('.hero__title', {
    yPercent: -22,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to('.hero__gl', {
    yPercent: 16,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  });

  if (field) {
    let target = 0;
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => (target = Math.min(Math.abs(self.getVelocity()) / 350, 7)),
    });
    gsap.ticker.add(() => {
      field.boost += (target - field.boost) * 0.1;
      target *= 0.9;
    });
  }
}

/* Marquee ----------------------------------------------------------------- */
function initMarquee() {
  if (reduce) return;
  const tweens = $$('[data-marquee-row]').map((row) => {
    const dir = Number(row.dataset.dir) || -1;
    return gsap.fromTo(
      row,
      { xPercent: dir < 0 ? 0 : -50 },
      { xPercent: dir < 0 ? -50 : 0, duration: 38, ease: 'none', repeat: -1 },
    );
  });
  if (!tweens.length) return;
  const speed = { v: 1 };
  ScrollTrigger.create({
    trigger: '[data-marquee]',
    start: 'top bottom',
    end: 'bottom top',
    onUpdate(self) {
      const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 220, 9);
      gsap.to(speed, {
        v: boost,
        duration: 0.2,
        overwrite: true,
        onUpdate: () => tweens.forEach((t) => t.timeScale(speed.v)),
        onComplete: () =>
          gsap.to(speed, {
            v: 1,
            duration: 1.2,
            onUpdate: () => tweens.forEach((t) => t.timeScale(speed.v)),
          }),
      });
    },
  });
}

/* Generic reveals --------------------------------------------------------- */
function initReveals() {
  if (reduce) return;

  $$('[data-lines]').forEach((el) => {
    SplitText.create(el.children.length ? [...el.children] : el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'ln',
      autoSplit: true,
      onSplit(self) {
        return gsap.from(self.lines, {
          yPercent: 112,
          duration: 1.15,
          stagger: 0.09,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
        });
      },
    });
  });

  $$('[data-fade]').forEach((el) => {
    gsap.from(el, {
      y: 30,
      opacity: 0,
      duration: 1.1,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  $$('[data-stagger]').forEach((el) => {
    gsap.from(el.children, {
      y: 60,
      opacity: 0,
      duration: 1.1,
      stagger: 0.09,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 86%', once: true },
    });
  });

  $$('.label').forEach((el) => {
    gsap.from(el, {
      x: -16,
      opacity: 0,
      duration: 0.9,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });

  // Manifesto: words light up as you read.
  $$('[data-words]').forEach((el) => {
    gsap.fromTo(
      $$('.w', el),
      { opacity: 0.13 },
      {
        opacity: 1,
        stagger: 0.08,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 52%', scrub: 0.4 },
      },
    );
  });

  // Stats count up; the final text is kept for no-JS / reduced motion.
  $$('[data-count]').forEach((el) => {
    const match = el.textContent!.trim().match(/^(\d+(?:[.,]\d+)?)(.*)$/);
    if (!match) return;
    const sep = match[1].includes(',') ? ',' : '.';
    const decimals = (match[1].split(/[.,]/)[1] ?? '').length;
    const target = parseFloat(match[1].replace(',', '.'));
    const value = { v: 0 };
    const render = () => (el.textContent = value.v.toFixed(decimals).replace('.', sep) + match[2]);
    render();
    gsap.to(value, {
      v: target,
      duration: 2,
      ease: 'power3.out',
      onUpdate: render,
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
}

/* Apps -------------------------------------------------------------------- */
function initApps() {
  const apps = $$('[data-app]');
  if (!apps.length) return;

  // Only run the screenshot walls that are on screen.
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle('is-live', e.isIntersecting)),
    { rootMargin: '10% 0px' },
  );
  $$('[data-shots]').forEach((el) => io.observe(el));

  if (reduce) return;

  apps.forEach((app) => {
    const info = $('.app__info', app)!;
    const shots = $('.app__shots', app)!;
    const tl = gsap.timeline({ scrollTrigger: { trigger: app, start: 'top 62%', once: true } });
    tl.from(info.children, { y: 44, opacity: 0, duration: 1, stagger: 0.07, ease: 'expo.out' }).from(
      shots,
      { opacity: 0, xPercent: 8, duration: 1.4, ease: 'expo.out' },
      0.1,
    );
  });

  const mm = gsap.matchMedia();
  mm.add(DECK, () => {
    // Deck effect: each card sinks back and dims while the next one slides over it.
    apps.forEach((app, i) => {
      const next = apps[i + 1];
      const card = $('[data-app-card]', app)!;
      if (!next) return;
      gsap.to(card, {
        scale: 0.9,
        '--dim': 0.72,
        ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: 'top top', scrub: true },
      });
    });

    if (!fine) return;
    // The wall leans towards the pointer.
    const cleanups = apps.map((app) => {
      const shots = $('[data-shots]', app)!;
      const move = (e: PointerEvent) => {
        const r = app.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(shots, { '--rx': `${-y * 7}deg`, '--ry': `${x * 9}deg`, duration: 1.2, ease: 'power3.out', overwrite: 'auto' });
      };
      const leave = () => gsap.to(shots, { '--rx': '0deg', '--ry': '0deg', duration: 1.6, ease: 'power3.out', overwrite: 'auto' });
      app.addEventListener('pointermove', move);
      app.addEventListener('pointerleave', leave);
      return () => {
        app.removeEventListener('pointermove', move);
        app.removeEventListener('pointerleave', leave);
      };
    });
    return () => cleanups.forEach((fn) => fn());
  });
}

/* Method ------------------------------------------------------------------ */
function initMethod() {
  if (reduce) return;

  const steps = $('[data-steps]');
  if (steps) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: steps, start: 'top 82%', once: true } });
    tl.from('[data-step]', { y: 70, opacity: 0, duration: 1.1, stagger: 0.1, ease: 'expo.out' });
    $$('[data-step]', steps).forEach((step, i) => {
      tl.from(
        $$('.glyph i.is-on', step),
        { scale: 0, duration: 0.6, stagger: 0.05, ease: 'back.out(2.4)', clearProps: 'transform' },
        0.25 + i * 0.12,
      );
    });
  }

  const term = $('[data-term]');
  if (term) {
    const cmd = $('[data-term-cmd]', term)!;
    const text = cmd.textContent ?? '';
    const lines = $$('[data-term-line]', term);
    const typed = { n: 0 };
    cmd.textContent = '';
    gsap.set(lines, { autoAlpha: 0, x: -10 });
    gsap
      .timeline({ scrollTrigger: { trigger: term, start: 'top 78%', once: true }, delay: 0.3 })
      .to(typed, {
        n: text.length,
        duration: text.length * 0.07,
        ease: 'none',
        onUpdate: () => (cmd.textContent = text.slice(0, Math.round(typed.n))),
      })
      .to(lines, { autoAlpha: 1, x: 0, duration: 0.35, stagger: 0.34, ease: 'power2.out' }, '+=0.35');
  }
}

/* Team -------------------------------------------------------------------- */
function initTeam() {
  // Founder cards: the tile pattern reshuffles itself.
  $$('[data-founder-grid]').forEach((grid, gi) => {
    const tiles = $$('i', grid);
    const shuffle = () => {
      const on = new Set<number>();
      while (on.size < 4) on.add(Math.floor(Math.random() * tiles.length));
      tiles.forEach((t, i) => t.classList.toggle('is-on', on.has(i)));
    };
    // Deterministic first paint so the two cards differ.
    const seeds = [
      [0, 1, 2, 5],
      [2, 5, 8, 6],
    ];
    tiles.forEach((t, i) => t.classList.toggle('is-on', seeds[gi % seeds.length].includes(i)));
    if (reduce) return;
    let timer = 0;
    new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (entry.isIntersecting) timer = window.setInterval(shuffle, 2200 + gi * 350);
    }).observe(grid);
  });

  if (reduce || !fine) return;
  $$('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, { rotateY: x * 9, rotateX: -y * 9, duration: 0.7, ease: 'power3.out', overwrite: 'auto' });
    });
    el.addEventListener('pointerleave', () =>
      gsap.to(el, { rotateY: 0, rotateX: 0, duration: 1.2, ease: 'elastic.out(1, 0.55)', overwrite: 'auto' }),
    );
  });
}

/* Contact + footer -------------------------------------------------------- */
function initContact() {
  const copy = $<HTMLButtonElement>('[data-copy]');
  if (copy) {
    const label = copy.textContent!.trim();
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(copy.dataset.copy!);
        copy.textContent = `${copy.dataset.copied} ✓`;
        setTimeout(() => (copy.textContent = label), 1800);
      } catch {}
    });
  }

  if (reduce) return;

  const section = $('[data-contact]');
  const mark = $('[data-contact-mark] .mark');
  if (section && mark) {
    const order = ['.t-violet', '.t-cyan', '.t-blue', '.t-amber', '.t-coral'];
    gsap.from(
      order.map((sel) => $(sel, mark)!),
      {
        scale: 0,
        opacity: 0,
        transformOrigin: '50% 50%',
        duration: 1,
        stagger: 0.11,
        ease: 'back.out(1.6)',
        scrollTrigger: { trigger: section, start: 'top 60%', once: true },
      },
    );
    gsap.fromTo(
      mark,
      { xPercent: -10 },
      {
        xPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
  }

  const footerLogo = $('[data-footer-logo]');
  if (footerLogo) {
    gsap.from(footerLogo, {
      yPercent: 40,
      opacity: 0,
      duration: 1.4,
      ease: 'expo.out',
      scrollTrigger: { trigger: footerLogo, start: 'top 96%', once: true },
    });
  }
}

/* Pointer niceties -------------------------------------------------------- */
function initPointer() {
  if (reduce || !fine) return;

  const cursor = $('[data-cursor]');
  if (cursor) {
    const x = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3.out' });
    const y = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3.out' });
    addEventListener(
      'pointermove',
      (e) => {
        x(e.clientX);
        y(e.clientY);
        cursor.classList.add('is-on');
        const interactive = (e.target as Element).closest?.('a, button, [data-tilt]');
        cursor.classList.toggle('is-link', Boolean(interactive));
      },
      { passive: true },
    );
    document.documentElement.addEventListener('pointerleave', () => cursor.classList.remove('is-on'));
  }

  $$('[data-magnetic]').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.2);
      y((e.clientY - (r.top + r.height / 2)) * 0.3);
    });
    el.addEventListener('pointerleave', () => {
      x(0);
      y(0);
    });
  });
}

/* Boot -------------------------------------------------------------------- */
async function boot() {
  // Wait (briefly) for the web fonts so line splitting measures the real glyphs.
  await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 1500))]);

  initNav();
  initHero();
  initMarquee();
  initReveals();
  initApps();
  initMethod();
  initTeam();
  initContact();
  initPointer();

  addEventListener('load', () => ScrollTrigger.refresh());
  if (location.hash.length > 1) requestAnimationFrame(() => scrollToTarget(location.hash));
}

boot();
