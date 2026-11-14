/**
 * Page behaviours: navigation, the hero's pointer parallax, the app-icon tilt,
 * section reveals and the copy-address button. No dependencies.
 */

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
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});
matchMedia('(min-width: 901px)').addEventListener('change', () => setMenu(false));

/* Hero: the logo and the apps around it shift slightly with the pointer ---- */
const hero = $('[data-hero]');
const orbit = $('[data-orbit]');
if (hero && orbit && fine && !reduce) {
  const layers = $$('[data-depth]', orbit).map((el) => ({ el, depth: Number(el.dataset.depth) || 0 }));
  const RANGE = 16; // px at depth 1
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    for (const { el, depth } of layers) {
      el.style.translate = `${(x * depth * RANGE * 2).toFixed(1)}px ${(y * depth * RANGE * 2).toFixed(1)}px`;
    }
  });
  hero.addEventListener('pointerleave', () => layers.forEach(({ el }) => (el.style.translate = '0px 0px')));
}

/* App icons lean towards the pointer -------------------------------------- */
if (fine && !reduce) {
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
}

/* Sections fade up as they enter the screen ------------------------------- */
const reveals = $$('[data-reveal]');
if ('IntersectionObserver' in window) {
  reveals.forEach((el) => {
    // siblings come in one after the other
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
      /* clipboard refused — the address is on the button right next to this one */
    }
  });
}
