"use client";

import { useEffect } from "react";

/**
 * Blue liquid in the footer: a small WebGL fluid simulation laid over its dark background,
 * under its links. `stir` works on any dark band. Moving the pointer over the band
 * pushes the liquid along and leaves a little blue ink that swirls and fades. The canvas is
 * black where there is no ink and is screen-blended, so the black adds nothing and only the ink
 * shows.
 *
 * Only on devices with a mouse, without reduced motion, and with WebGL2. It runs only
 * while it is on screen and stops a few seconds after the pointer goes still, once the ink has faded.
 */

// Grid sizes along the band's long side; the short side follows its shape (a thin band
// gets a thin grid rather than a huge one).
const SIM_RES = 288;
const DYE_RES = 1152;
const DENSITY_DISSIPATION = 0.9;
const VELOCITY_DISSIPATION = 0.25;
const PRESSURE = 0.8;
const PRESSURE_ITERATIONS = 20;
const CURL = 18;
const SPLAT_RADIUS = 0.0022;
const SPLAT_FORCE = 6000;
const IDLE_MS = 7000;

const VERT = `#version 300 es
precision highp float;
in vec2 aPos;
uniform vec2 texel;
out vec2 vUv, vL, vR, vT, vB;
void main() {
  vUv = aPos * 0.5 + 0.5;
  vL = vUv - vec2(texel.x, 0.0);
  vR = vUv + vec2(texel.x, 0.0);
  vT = vUv + vec2(0.0, texel.y);
  vB = vUv - vec2(0.0, texel.y);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const head = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv, vL, vR, vT, vB;
out vec4 o;
`;

const FRAG = {
  splat: `${head}
uniform sampler2D uTarget;
uniform float aspect, radius;
uniform vec3 color;
uniform vec2 point;
void main() {
  vec2 p = vUv - point;
  p.x *= aspect;
  vec3 s = exp(-dot(p, p) / radius) * color;
  o = vec4(texture(uTarget, vUv).xyz + s, 1.0);
}`,
  advect: `${head}
uniform sampler2D uVelocity, uSource;
uniform vec2 simTexel;
uniform float dt, dissipation;
void main() {
  vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * simTexel;
  o = texture(uSource, coord) / (1.0 + dissipation * dt);
}`,
  divergence: `${head}
uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).x, R = texture(uVelocity, vR).x;
  float T = texture(uVelocity, vT).y, B = texture(uVelocity, vB).y;
  vec2 C = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) L = -C.x;
  if (vR.x > 1.0) R = -C.x;
  if (vT.y > 1.0) T = -C.y;
  if (vB.y < 0.0) B = -C.y;
  o = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,
  curl: `${head}
uniform sampler2D uVelocity;
void main() {
  float L = texture(uVelocity, vL).y, R = texture(uVelocity, vR).y;
  float T = texture(uVelocity, vT).x, B = texture(uVelocity, vB).x;
  o = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`,
  vorticity: `${head}
uniform sampler2D uVelocity, uCurl;
uniform float curl, dt;
void main() {
  float L = texture(uCurl, vL).x, R = texture(uCurl, vR).x;
  float T = texture(uCurl, vT).x, B = texture(uCurl, vB).x;
  float C = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C;
  force.y *= -1.0;
  vec2 vel = texture(uVelocity, vUv).xy + force * dt;
  o = vec4(clamp(vel, -1000.0, 1000.0), 0.0, 1.0);
}`,
  clear: `${head}
uniform sampler2D uTexture;
uniform float value;
void main() { o = value * texture(uTexture, vUv); }`,
  pressure: `${head}
uniform sampler2D uPressure, uDivergence;
void main() {
  float L = texture(uPressure, vL).x, R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x, B = texture(uPressure, vB).x;
  float div = texture(uDivergence, vUv).x;
  o = vec4((L + R + B + T - div) * 0.25, 0.0, 0.0, 1.0);
}`,
  gradient: `${head}
uniform sampler2D uPressure, uVelocity;
void main() {
  float L = texture(uPressure, vL).x, R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x, B = texture(uPressure, vB).x;
  vec2 vel = texture(uVelocity, vUv).xy - vec2(R - L, T - B);
  o = vec4(vel, 0.0, 1.0);
}`,
  // The ink, lit a little from its own slopes so it reads as a liquid, and kept below white.
  display: `${head}
uniform sampler2D uDye;
uniform vec2 texel;
void main() {
  vec3 c = texture(uDye, vUv).rgb;
  float dx = length(texture(uDye, vR).rgb) - length(texture(uDye, vL).rgb);
  float dy = length(texture(uDye, vT).rgb) - length(texture(uDye, vB).rgb);
  vec3 n = normalize(vec3(dx, dy, length(texel)));
  float light = clamp(dot(n, vec3(0.0, 0.0, 1.0)) + 0.7, 0.7, 1.0);
  c = vec3(1.0) - exp(-c * light * 1.5);
  o = vec4(c, 1.0);
}`,
};

type Program = { program: WebGLProgram; u: Record<string, WebGLUniformLocation | null> };
type Target = { tex: WebGLTexture; fbo: WebGLFramebuffer; w: number; h: number };
type Double = { read: Target; write: Target; swap: () => void };

/** Lays the liquid over one dark band, with `amount` setting how much ink each stroke leaves.
 * Returns how to take it away, or nothing if it cannot run. */
function stir(host: HTMLElement, after: Element | null, amount = 1): (() => void) | undefined {
  const canvas = document.createElement("canvas");
  canvas.className = "blue-liquid";
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    depth: false,
    stencil: false,
    antialias: false,
    preserveDrawingBuffer: false,
  });
  if (!gl || !(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"))) return;
  host.insertBefore(canvas, after ? after.nextSibling : host.firstChild);

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    return shader;
  };
  const vert = compile(gl.VERTEX_SHADER, VERT);
  const make = (source: string): Program => {
    const program = gl.createProgram()!;
    gl.attachShader(program, vert);
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, source));
    gl.bindAttribLocation(program, 0, "aPos");
    gl.linkProgram(program);
    const u: Program["u"] = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < count; i++) {
      const name = gl.getActiveUniform(program, i)!.name;
      u[name] = gl.getUniformLocation(program, name);
    }
    return { program, u };
  };
  const p = Object.fromEntries(Object.entries(FRAG).map(([k, src]) => [k, make(src)])) as Record<
    keyof typeof FRAG,
    Program
  >;
  if (!gl.getProgramParameter(p.display.program, gl.LINK_STATUS)) {
    canvas.remove();
    return;
  }

  const quad = gl.createVertexArray();
  gl.bindVertexArray(quad);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(0);

  const target = (w: number, h: number, filter: number): Target => {
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    const fbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fbo, w, h };
  };
  const double = (w: number, h: number, filter: number): Double => {
    const d: Double = {
      read: target(w, h, filter),
      write: target(w, h, filter),
      swap: () => {
        [d.read, d.write] = [d.write, d.read];
      },
    };
    return d;
  };
  const free = (...targets: Target[]) =>
    targets.forEach((t) => {
      gl.deleteTexture(t.tex);
      gl.deleteFramebuffer(t.fbo);
    });

  const size = (res: number) => {
    let aspect = gl.drawingBufferWidth / gl.drawingBufferHeight;
    if (aspect < 1) aspect = 1 / aspect;
    const max = res;
    const min = Math.max(8, Math.round(res / aspect));
    return gl.drawingBufferWidth > gl.drawingBufferHeight ? [max, min] : [min, max];
  };

  let velocity: Double, dye: Double, pressure: Double, divergence: Target, curl: Target;
  const build = () => {
    if (velocity) free(velocity.read, velocity.write, dye.read, dye.write, pressure.read, pressure.write, divergence, curl);
    const [sw, sh] = size(SIM_RES);
    const [dw, dh] = size(DYE_RES);
    velocity = double(sw, sh, gl.LINEAR);
    dye = double(dw, dh, gl.LINEAR);
    pressure = double(sw, sh, gl.NEAREST);
    divergence = target(sw, sh, gl.NEAREST);
    curl = target(sw, sh, gl.NEAREST);
  };

  const fit = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = Math.max(1, Math.round(host.clientWidth * dpr));
    const h = Math.max(1, Math.round(host.clientHeight * dpr));
    if (canvas.width === w && canvas.height === h && velocity) return;
    canvas.width = w;
    canvas.height = h;
    build();
  };
  fit();

  const pick = (prog: Program, texelOf: Target | null) => {
    gl.useProgram(prog.program);
    if (texelOf) gl.uniform2f(prog.u.texel, 1 / texelOf.w, 1 / texelOf.h);
    return prog.u;
  };
  let unit = 0;
  const bind = (loc: WebGLUniformLocation | null, t: Target) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t.tex);
    gl.uniform1i(loc, unit++);
  };
  const draw = (to: Target | null) => {
    unit = 0;
    if (to) {
      gl.viewport(0, 0, to.w, to.h);
      gl.bindFramebuffer(gl.FRAMEBUFFER, to.fbo);
    } else {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const splat = (x: number, y: number, dx: number, dy: number, color: [number, number, number]) => {
    const aspect = canvas.width / canvas.height;
    const radius = SPLAT_RADIUS * (aspect > 1 ? aspect : 1);
    let u = pick(p.splat, velocity.read);
    bind(u.uTarget, velocity.read);
    gl.uniform1f(u.aspect, aspect);
    gl.uniform2f(u.point, x, y);
    gl.uniform3f(u.color, dx, dy, 0);
    gl.uniform1f(u.radius, radius);
    draw(velocity.write);
    velocity.swap();

    u = pick(p.splat, dye.read);
    bind(u.uTarget, dye.read);
    gl.uniform1f(u.aspect, aspect);
    gl.uniform2f(u.point, x, y);
    gl.uniform3f(u.color, ...color);
    gl.uniform1f(u.radius, radius);
    draw(dye.write);
    dye.swap();
  };

  const step = (dt: number) => {
    let u = pick(p.curl, velocity.read);
    bind(u.uVelocity, velocity.read);
    draw(curl);

    u = pick(p.vorticity, velocity.read);
    bind(u.uVelocity, velocity.read);
    bind(u.uCurl, curl);
    gl.uniform1f(u.curl, CURL);
    gl.uniform1f(u.dt, dt);
    draw(velocity.write);
    velocity.swap();

    u = pick(p.divergence, velocity.read);
    bind(u.uVelocity, velocity.read);
    draw(divergence);

    u = pick(p.clear, pressure.read);
    bind(u.uTexture, pressure.read);
    gl.uniform1f(u.value, PRESSURE);
    draw(pressure.write);
    pressure.swap();

    u = pick(p.pressure, pressure.read);
    for (let i = 0; i < PRESSURE_ITERATIONS; i++) {
      bind(u.uPressure, pressure.read);
      bind(u.uDivergence, divergence);
      draw(pressure.write);
      pressure.swap();
    }

    u = pick(p.gradient, velocity.read);
    bind(u.uPressure, pressure.read);
    bind(u.uVelocity, velocity.read);
    draw(velocity.write);
    velocity.swap();

    u = pick(p.advect, velocity.read);
    gl.uniform2f(u.simTexel, 1 / velocity.read.w, 1 / velocity.read.h);
    bind(u.uVelocity, velocity.read);
    bind(u.uSource, velocity.read);
    gl.uniform1f(u.dt, dt);
    gl.uniform1f(u.dissipation, VELOCITY_DISSIPATION);
    draw(velocity.write);
    velocity.swap();

    u = pick(p.advect, dye.read);
    gl.uniform2f(u.simTexel, 1 / velocity.read.w, 1 / velocity.read.h);
    bind(u.uVelocity, velocity.read);
    bind(u.uSource, dye.read);
    gl.uniform1f(u.dissipation, DENSITY_DISSIPATION);
    draw(dye.write);
    dye.swap();

    u = pick(p.display, dye.read);
    bind(u.uDye, dye.read);
    draw(null);
  };

  // The brand's blues, from deep cobalt to a lighter azure, a little different each stroke.
  let hue = 0;
  const ink = (): [number, number, number] => {
    hue += 0.035;
    const t = (Math.sin(hue) + 1) / 2;
    const k = 0.12 * amount;
    return [(0.015 + 0.06 * t) * k, (0.09 + 0.2 * t) * k, k];
  };

  let pointer: { x: number; y: number } | null = null;
  let pending: { x: number; y: number; dx: number; dy: number }[] = [];
  let lastInput = 0;
  let visible = true;
  let frame = 0;
  let last = 0;

  const loop = (now: number) => {
    frame = 0;
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    for (const s of pending) splat(s.x, s.y, s.dx, s.dy, ink());
    pending = [];
    step(dt);
    if (visible && now - lastInput < IDLE_MS) frame = requestAnimationFrame(loop);
  };
  const wake = () => {
    if (frame || !visible) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };

  const move = (event: PointerEvent) => {
    const box = host.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = 1 - (event.clientY - box.top) / box.height;
    if (pointer) {
      const aspect = box.width / box.height;
      let dx = x - pointer.x;
      let dy = y - pointer.y;
      if (aspect < 1) dx *= aspect;
      if (aspect > 1) dy /= aspect;
      if (dx || dy) pending.push({ x, y, dx: dx * SPLAT_FORCE, dy: dy * SPLAT_FORCE });
    }
    pointer = { x, y };
    lastInput = performance.now();
    wake();
  };
  const leave = () => {
    pointer = null;
  };

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  observer.observe(host);
  const resize = new ResizeObserver(() => {
    fit();
    wake();
  });
  resize.observe(host);

  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);

  return () => {
    if (frame) cancelAnimationFrame(frame);
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", leave);
    observer.disconnect();
    resize.disconnect();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  };
}

export function BlueLiquid() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const footer = document.querySelector<HTMLElement>("div:is(.orvann-home, .orvann-inner, .orvann-rest) .site-footer");
    if (!footer) return;
    return stir(footer, null, 0.55);
  }, []);

  return null;
}
