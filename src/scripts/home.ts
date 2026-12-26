/* The number counts up the first time it is seen. The page already holds the final value. */
const number = document.querySelector<HTMLElement>('[data-count]');
if (number && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const final = number.dataset.count!;
  const target = Number(final.replace(/\D/g, ''));
  const format = new Intl.NumberFormat(document.documentElement.lang);
  new IntersectionObserver((entries, observer) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / 1400);
      number.textContent = p < 1 ? format.format(Math.round(target * (1 - (1 - p) ** 4))) : final;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, { threshold: 0.6 }).observe(number);
}
