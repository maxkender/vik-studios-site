/**
 * The hero background: a field of 45° tiles — the same grid the logo is built on —
 * lit by chevron-shaped waves that keep fast-forwarding to the right.
 * Plain WebGL, one full-screen triangle, no dependencies.
 */

const VERT = /* glsl */ `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

const FRAG = /* glsl */ `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;   // px, origin bottom-left
uniform float uHover;  // 0..1
uniform float uIntro;  // 0..1
uniform float uTile;   // tile side, px
uniform float uFocus;  // 0..1 — how much the text side is dimmed

const vec3 NAVY   = vec3(0.000, 0.067, 0.239);
const vec3 DEEP   = vec3(0.000, 0.035, 0.140);
const vec3 VIOLET = vec3(0.545, 0.271, 1.000);
const vec3 CYAN   = vec3(0.129, 0.686, 1.000);
const vec3 BLUE   = vec3(0.000, 0.302, 1.000);
const vec3 AMBER  = vec3(1.000, 0.733, 0.271);
const vec3 CORAL  = vec3(1.000, 0.314, 0.314);

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Logo order, top to bottom: violet, cyan, blue (the tip), amber, coral.
vec3 band(float y) {
  if (y > 0.6) return VIOLET;
  if (y > 0.2) return CYAN;
  if (y > -0.2) return BLUE;
  if (y > -0.6) return AMBER;
  return CORAL;
}

float roundBox(vec2 p, float b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 px = gl_FragCoord.xy - 0.5 * uRes;
  float inv = 1.0 / (uTile * 1.41421356);

  // Rotate the grid 45°: every cell is a diamond on screen.
  vec2 g = vec2(px.x - px.y, px.x + px.y) * inv;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  vec2 c = id + 0.5;
  vec2 cpx = vec2(c.x + c.y, c.y - c.x) * uTile * 0.70710678;   // cell centre, px
  vec2 n = cpx / (0.5 * uRes.y);                                // y in -1..1
  float aspect = uRes.x / uRes.y;
  float h = hash(id);

  // ">"-shaped fronts travelling right. Evaluated per cell, so edges stay crisp.
  float chev = n.x + abs(n.y);
  float period = 2.6;
  float k = fract((uTime * 0.42 - chev) / period);   // 0 just behind a front
  float wave = exp(-k * 6.0) * smoothstep(0.0, 0.035, k);
  float lit = step(h, wave * 1.3) * (0.3 + 0.7 * wave);

  // A few tiles flicker on their own.
  float tick = floor(uTime * 1.2 + h * 8.0);
  float spark = step(0.988, hash(id + tick)) * 0.55;

  // Text sits on the left: keep that side calm.
  float focus = mix(1.0, 0.12 + 0.88 * smoothstep(-aspect * 0.75, aspect * 0.5, n.x), uFocus);
  float I = max(lit, spark) * focus;

  // Tiles wake up under the pointer.
  float md = length(cpx - (uMouse - 0.5 * uRes)) / uRes.y;
  float glow = smoothstep(0.34, 0.0, md) * uHover;
  I = max(I, glow * (0.3 + 0.7 * h));
  I *= uIntro;

  // Resting tiles are small dots; lit tiles grow until they touch, like the logo.
  float size = mix(0.055, 0.5, pow(I, 0.65));
  float d = roundBox(f, size, size * 0.34);
  float aa = inv * 1.4;
  float fill = smoothstep(aa, -aa, d);

  vec3 col = band(n.y);
  vec3 rest = vec3(0.16, 0.24, 0.52);
  vec3 tile = mix(rest, col, smoothstep(0.02, 0.3, I));
  tile *= 1.0 + 0.1 * (f.y - f.x);   // faint facet shading

  // Backdrop: navy with two slow colour washes.
  vec2 s = px / (0.5 * uRes.y);
  vec3 bg = mix(NAVY, DEEP, smoothstep(0.2, 1.9, length(s * vec2(0.55, 1.0))));
  bg += VIOLET * 0.16 * exp(-2.2 * length(s - vec2(aspect * 0.62, 0.55 + 0.12 * sin(uTime * 0.21))));
  bg += BLUE * 0.22 * exp(-2.0 * length(s - vec2(aspect * 0.85, -0.6 + 0.1 * cos(uTime * 0.17))));
  bg += col * I * 0.07;

  float alpha = fill * mix(0.5, 1.0, smoothstep(0.0, 0.25, I)) * mix(0.55, 1.0, uIntro);
  vec3 outc = mix(bg, tile, alpha);
  outc += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.012;   // de-band
  gl_FragColor = vec4(outc, 1.0);
}
`;

export interface TileField {
  /** 0..1 — fades the tiles in. */
  intro: number;
  /** Extra time multiplier, e.g. driven by scroll velocity. */
  boost: number;
  destroy(): void;
}

export function createTileField(canvas: HTMLCanvasElement, opts: { animate?: boolean } = {}): TileField | null {
  const animate = opts.animate ?? true;
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;

  const program = gl.createProgram()!;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const U = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    res: U('uRes'),
    time: U('uTime'),
    mouse: U('uMouse'),
    hover: U('uHover'),
    intro: U('uIntro'),
    tile: U('uTile'),
    focus: U('uFocus'),
  };

  const state: TileField = { intro: animate ? 0 : 1, boost: 0, destroy };
  let dpr = 1;
  let width = 0;
  let height = 0;
  let time = animate ? 0 : 3.4;
  let last = 0;
  let raf = 0;
  let visible = true;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0, hover: 0, thover: 0 };

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    width = Math.max(1, Math.round(rect.width * dpr));
    height = Math.max(1, Math.round(rect.height * dpr));
    canvas.width = width;
    canvas.height = height;
    gl!.viewport(0, 0, width, height);
    if (!animate || !raf) draw();
  }

  function draw() {
    const cssH = height / dpr;
    const tile = Math.min(92, Math.max(46, cssH / 11.5)) * dpr;
    gl!.uniform2f(u.res, width, height);
    gl!.uniform1f(u.time, time);
    gl!.uniform2f(u.mouse, mouse.x * dpr, height - mouse.y * dpr);
    gl!.uniform1f(u.hover, mouse.hover);
    gl!.uniform1f(u.intro, state.intro);
    gl!.uniform1f(u.tile, tile);
    gl!.uniform1f(u.focus, width / dpr > 900 ? 1 : 0.75);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    time += dt * (1 + state.boost);
    mouse.x += (mouse.tx - mouse.x) * 0.12;
    mouse.y += (mouse.ty - mouse.y) * 0.12;
    mouse.hover += (mouse.thover - mouse.hover) * 0.06;
    draw();
  }

  function start() {
    if (!animate || raf || !visible || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  const onMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    mouse.tx = e.clientX - rect.left;
    mouse.ty = e.clientY - rect.top;
    mouse.thover = e.clientY < rect.bottom ? 1 : 0;
  };
  const onLeave = () => (mouse.thover = 0);
  const onVisibility = () => (document.hidden ? stop() : start());

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    visible ? start() : stop();
  });
  io.observe(canvas);
  window.addEventListener('pointermove', onMove, { passive: true });
  document.documentElement.addEventListener('pointerleave', onLeave);
  document.addEventListener('visibilitychange', onVisibility);

  resize();
  start();

  function destroy() {
    stop();
    ro.disconnect();
    io.disconnect();
    window.removeEventListener('pointermove', onMove);
    document.documentElement.removeEventListener('pointerleave', onLeave);
    document.removeEventListener('visibilitychange', onVisibility);
  }

  return state;
}
