/**
 * Small, dependency-free behaviours: navigation state, mobile menu,
 * a soft fade as sections enter the screen, and the copy-address button.
 */

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(sel),
];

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
menu?.addEventListener('click', (e) => (e.target as Element).closest('a') && setMenu(false));
addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
matchMedia('(min-width: 861px)').addEventListener('change', () => setMenu(false));

// Remember an explicit language choice so the first-visit redirect never overrides it.
$$('[data-locale]').forEach((link) =>
  link.addEventListener('click', () => {
    try {
      localStorage.setItem('vik-locale', link.dataset.locale!);
    } catch {
      /* storage unavailable — nothing to remember */
    }
  }),
);

/* Fade sections in as they enter the screen ------------------------------- */
const reveals = $$('[data-reveal]');
if ('IntersectionObserver' in window) {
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
      /* clipboard refused — the address is visible next to the button */
    }
  });
}
