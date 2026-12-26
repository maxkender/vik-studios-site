/* The mobile menu. Everything else is plain HTML and CSS. */

const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
const menu = document.querySelector<HTMLElement>('[data-menu]');
if (burger && menu) {
  const label = burger.querySelector<HTMLElement>('[data-open]')!;
  const set = (open: boolean) => {
    burger.setAttribute('aria-expanded', String(open));
    menu.inert = !open;
    document.documentElement.classList.toggle('is-menu', open);
    label.textContent = open ? label.dataset.close! : label.dataset.open!;
  };
  burger.addEventListener('click', () => set(burger.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => (e.target as HTMLElement).closest('a') && set(false));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
      set(false);
      burger.focus();
    }
  });
  matchMedia('(min-width: 941px)').addEventListener('change', () => set(false));
}
