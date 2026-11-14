/**
 * The hero "pit": app icons, key numbers and brand tiles as physical objects.
 * They drop in once, pile up at the bottom of the hero and then rest —
 * the simulation stops as soon as everything is asleep. With a mouse they can
 * be grabbed and thrown; on touch screens a tap makes them jump (so swiping
 * over them still scrolls the page).
 */
import type Matter from 'matter-js';

interface Piece {
  el: HTMLElement;
  body: Matter.Body;
  w: number;
  h: number;
}

const WALL = 400;

export async function initPit(pit: HTMLElement) {
  const items = [...pit.querySelectorAll<HTMLElement>('[data-body]')];
  if (!items.length) return;

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    pit.classList.add('is-static');
    return;
  }

  let M: typeof Matter;
  try {
    M = (await import('matter-js')).default;
  } catch {
    pit.classList.add('is-static');
    return;
  }
  const { Engine, Bodies, Body, Composite, Constraint, Sleeping } = M;

  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const engine = Engine.create({ enableSleeping: true });
  engine.gravity.y = 1.2;

  let pieces: Piece[] = [];
  let walls: Matter.Body[] = [];
  let width = 0;
  let height = 0;
  let raf = 0;
  let last = 0;
  let visible = true;
  let held = 0;

  const rand = (min: number, max: number) => min + Math.random() * (max - min);

  /** Sizes come from CSS, so measure while the items are still laid out in the static row. */
  function measure() {
    pit.classList.remove('is-live');
    const sizes = items.map((el) => ({ w: el.offsetWidth, h: el.offsetHeight }));
    pit.classList.add('is-live');
    width = pit.clientWidth;
    height = pit.clientHeight;
    return sizes;
  }

  function buildWalls() {
    Composite.remove(engine.world, walls);
    const tall = height + 8000;
    walls = [
      Bodies.rectangle(width / 2, height + WALL / 2, width + WALL * 2, WALL, { isStatic: true }),
      Bodies.rectangle(-WALL / 2, height - tall / 2, WALL, tall, { isStatic: true }),
      Bodies.rectangle(width + WALL / 2, height - tall / 2, WALL, tall, { isStatic: true }),
    ];
    Composite.add(engine.world, walls);
  }

  function makeBody(el: HTMLElement, x: number, y: number, w: number, h: number, angle: number) {
    const pill = el.classList.contains('pit__pill');
    return Bodies.rectangle(x, y, w, h, {
      angle,
      chamfer: { radius: pill ? h / 2 - 1 : Math.min(w, h) * 0.22 },
      restitution: 0.32,
      friction: 0.5,
      frictionAir: 0.012,
      density: pill ? 0.0016 : 0.001,
    });
  }

  /** First drop: everything starts above the hero, staggered so it rains in over about a second. */
  function spawn() {
    const sizes = measure();
    buildWalls();
    const order = items.map((_, i) => i).sort(() => Math.random() - 0.5);
    pieces = items.map((el, i) => {
      const { w, h } = sizes[i];
      const x = rand(w / 2 + 8, Math.max(w / 2 + 9, width - w / 2 - 8));
      const y = -h - 60 - order.indexOf(i) * 85;
      const body = makeBody(el, x, y, w, h, rand(-0.6, 0.6));
      return { el, body, w, h };
    });
    Composite.add(engine.world, pieces.map((p) => p.body));
    render();
    start();
  }

  /** On resize the CSS sizes change, so rebuild the bodies where they stand. */
  function rebuild() {
    const oldWidth = width;
    const state = pieces.map((p) => ({ x: p.body.position.x, y: p.body.position.y, a: p.body.angle }));
    Composite.remove(engine.world, pieces.map((p) => p.body));
    const sizes = measure();
    buildWalls();
    pieces = items.map((el, i) => {
      const { w, h } = sizes[i];
      const x = Math.min(width - w / 2 - 4, Math.max(w / 2 + 4, (state[i].x / oldWidth) * width));
      const y = Math.min(height - h / 2, state[i].y) - 40;
      return { el, body: makeBody(el, x, y, w, h, state[i].a), w, h };
    });
    Composite.add(engine.world, pieces.map((p) => p.body));
    start();
  }

  function render() {
    for (const { el, body, w, h } of pieces) {
      const { x, y } = body.position;
      el.style.transform = `translate3d(${x - w / 2}px, ${y - h / 2}px, 0) rotate(${body.angle}rad)`;
    }
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(now - last || 16.7, 33);
    last = now;
    Engine.update(engine, dt);

    // Anything that escapes comes back in from the top.
    for (const p of pieces) {
      const { x, y } = p.body.position;
      if (y > height + 300 || x < -300 || x > width + 300) {
        Body.setPosition(p.body, { x: rand(p.w, width - p.w), y: -p.h });
        Body.setVelocity(p.body, { x: 0, y: 0 });
      }
    }
    render();
    if (!held && pieces.every((p) => p.body.isSleeping)) stop();
  }
  function start() {
    if (raf || !visible || document.hidden) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }
  const wakeAll = () => pieces.forEach((p) => Sleeping.set(p.body, false));
  const pieceOf = (el: Element) => pieces.find((p) => p.el === el);
  const local = (e: PointerEvent) => {
    const r = pit.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  items.forEach((el) => {
    if (fine) {
      // Mouse / trackpad: grab and throw.
      el.addEventListener('pointerdown', (e) => {
        const piece = pieceOf(el);
        if (!piece || e.button !== 0) return;
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        el.classList.add('is-held');
        held++;
        wakeAll();
        const at = local(e);
        const grip = Constraint.create({
          pointA: at,
          bodyB: piece.body,
          pointB: { x: at.x - piece.body.position.x, y: at.y - piece.body.position.y },
          stiffness: 0.14,
          damping: 0.12,
          length: 0,
        });
        Composite.add(engine.world, grip);
        start();

        const move = (ev: PointerEvent) => {
          grip.pointA = local(ev);
          Sleeping.set(piece.body, false);
        };
        const release = () => {
          Composite.remove(engine.world, grip);
          el.classList.remove('is-held');
          held = Math.max(0, held - 1);
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerup', release);
          el.removeEventListener('pointercancel', release);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerup', release);
        el.addEventListener('pointercancel', release);
      });
    } else {
      // Touch: a tap pops the piece into the air.
      el.addEventListener('click', () => {
        const piece = pieceOf(el);
        if (!piece) return;
        wakeAll();
        Body.setVelocity(piece.body, { x: rand(-5, 5), y: -rand(13, 18) });
        Body.setAngularVelocity(piece.body, rand(-0.25, 0.25));
        start();
      });
    }
  });

  let resizeTimer = 0;
  new ResizeObserver(() => {
    if (!pieces.length || pit.clientWidth === width) {
      // Height-only changes (mobile browser chrome) just move the floor.
      if (pieces.length && pit.clientHeight !== height) {
        height = pit.clientHeight;
        buildWalls();
        wakeAll();
        start();
      }
      return;
    }
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(rebuild, 150);
  }).observe(pit);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible) stop();
    else if (pieces.some((p) => !p.body.isSleeping)) start();
  }).observe(pit);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : pieces.some((p) => !p.body.isSleeping) && start()));

  spawn();
}
