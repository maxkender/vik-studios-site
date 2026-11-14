/**
 * Page behaviours: navigation, the hero pit, number count-up,
 * the app-icon tilt, section reveals and the copy-address button.
 */
import { initPit } from './pit';

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(sel),
];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* Navigation -------------------------------------------------------------- */
const nav = $('[data-nav]');
const burger = $<HTMLButtonElement>('[data-burger]');
const menu = $('[data-menu]');

if (nav) {
  const onScroll = () => nav.classList.toggle('is-solid', window.scrollY > 24);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });
}

function setMenu(open: boolean) {
  if (!nav || !burger || !menu) return;
  burger.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
  menu.toggleAttribute('inert', !open);
  nav.classList.toggle('is-open', open);
  document.documentElement.style.overflow = open ? 'hidden' : '';
  const label = $('.sr-only', burger);
  if (label) label.textContent = (open ? label.dataset.close : label.dataset.open) ?? '';
}
burger?.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
menu?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) setMenu(false);
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});
matchMedia('(min-width: 861px)').addEventListener('change', () => setMenu(false));

/* Hero pit ---------------------------------------------------------------- */
const pit = $('[data-pit]');
if (pit) {
  // Let the headline land first, then drop everything in.
  const go = () => setTimeout(() => initPit(pit), 350);
  if (document.readyState === 'complete') go();
  else addEventListener('load', go, { once: true });
}

/* Numbers count up once, when they come into view ------------------------- */
function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const out = $('[data-count-value]', el);
  if (!out || !Number.isFinite(target)) return;
  const locale = el.dataset.locale || 'en';
  const format = (n: number) => Math.round(n).toLocaleString(locale);
  const duration = target > 1000 ? 1900 : 1100;
  const t0 = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / duration);
    const eased = 1 - Math.pow(1 - p, 4);
    out.textContent = format(target * eased);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* Reveals ----------------------------------------------------------------- */
if (!reduce && 'IntersectionObserver' in window) {
  const targets = $$('.number, .lineup__head, .lineup__list > li, .studio__grid > *, .contact__inner > *');
  targets.forEach((el) => {
    el.classList.add('reveal');
    // siblings come in one after the other
    const index = [...(el.parentElement?.children ?? [])].indexOf(el);
    el.style.transitionDelay = `${Math.min(index, 4) * 90}ms`;
  });
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('is-in');
        io.unobserve(el);
        const counter = el.matches('.number') ? $('[data-count]', el) : null;
        if (counter) countUp(counter);
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  targets.forEach((el) => io.observe(el));
}

/* App icons lean towards the pointer; the section takes their colour ------ */
const lineup = $('[data-lineup]');
if (lineup && fine && !reduce) {
  $$('[data-tilt]', lineup).forEach((card) => {
    const icon = $('.appcard__icon', card);
    if (!icon) return;
    card.addEventListener('pointerenter', () => lineup.style.setProperty('--flood', `${card.dataset.color}55`));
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
      lineup.style.removeProperty('--flood');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--rx', '0deg');
    });
  });
}

/* Remember an explicit language choice ------------------------------------ */
$$('[data-locale]').forEach((link) =>
  link.addEventListener('click', () => {
    try {
      localStorage.setItem('vik-locale', link.dataset.locale!);
    } catch {
      /* storage unavailable */
    }
  }),
);

/* Copy the contact address ------------------------------------------------ */
const copy = $<HTMLButtonElement>('[data-copy]');
if (copy) {
  const label = copy.textContent!.trim();
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy!);
      copy.textContent = copy.dataset.copied!;
      setTimeout(() => (copy.textContent = label), 2000);
    } catch {
      /* clipboard refused — the address is on screen right above */
    }
  });
}
