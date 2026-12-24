"use client";

import { useEffect, useRef } from "react";

const VERT = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`;

// Two fine line gratings laid over each other at almost the same angle. Where they fall in and
// out of step, soft moiré bands appear and drift: a pattern you only see by looking from more
// than one angle. The pointer is a lens that turns one grating further and catches the lines in
// the cap red.
const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uLens;
uniform float uFreq;
out vec4 o;

float iso(float x) { return 1.0 - min(abs(fract(x - 0.5) - 0.5) / fwidth(x), 1.0); }

void main() {
  vec2 p = gl_FragCoord.xy / uRes.y;
  vec2 m = uMouse / uRes.y;
  float t = uTime;

  float d = length(p - m);
  float lens = exp(-d * d * 9.0) * uLens;

  float a1 = 0.46 + 0.05 * sin(t * 0.045);
  float a2 = a1 + 0.03 + 0.018 * sin(t * 0.031 + 1.7) + lens * 0.09;
  vec2 n1 = vec2(cos(a1), sin(a1));
  vec2 n2 = vec2(cos(a2), sin(a2));

  float g1 = iso(dot(p, n1) * uFreq);
  float g2 = iso(dot(p, n2) * uFreq + t * 0.12);
  float lines = max(g1, g2);

  // The beat between the two gratings, drawn as a soft band so it reads on any display.
  float beat = 0.5 + 0.5 * cos(6.2831 * uFreq * dot(p, n1 - n2) - t * 0.12 * 6.2831);
  beat = smoothstep(0.15, 1.0, beat);

  vec3 field = vec3(0.122, 0.243, 0.878);
  vec3 light = vec3(0.86, 0.89, 1.0);
  vec3 red = vec3(0.847, 0.149, 0.18);

  vec3 col = field;
  col = mix(col, light, lines * (0.03 + 0.07 * beat));
  col = mix(col, red, lines * lens * 0.55);
  col = mix(col, light, lens * 0.035);
  o = vec4(col, 1.0);
}`;

/** A living cobalt background. Pauses off screen; one still frame when motion is reduced. */
export function Field({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;

    const shader = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"),
      uTime = u("uTime"),
      uMouse = u("uMouse"),
      uLens = u("uLens"),
      uFreq = u("uFreq");

    const dpr = Math.min(devicePixelRatio, 1.5);
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      // One line every 7 CSS pixels, whatever the canvas height.
      gl.uniform1f(uFreq, r.height / 7);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const fine = matchMedia("(pointer: fine)").matches;
    let mx = -1e4,
      my = -1e4,
      tx = mx,
      ty = my,
      lens = 0,
      target = 0,
      raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tx = (e.clientX - r.left) * dpr;
      ty = (r.height - (e.clientY - r.top)) * dpr;
      if (mx < -1e3) ((mx = tx), (my = ty));
      target = e.clientY >= r.top && e.clientY <= r.bottom ? 1 : 0;
    };
    if (fine) addEventListener("pointermove", onMove, { passive: true });

    let visible = true,
      running = false;
    const start = performance.now();
    const frame = (now: number) => {
      mx += (tx - mx) * 0.07;
      my += (ty - my) * 0.07;
      lens += (target - lens) * 0.04;
      gl.uniform1f(uTime, (now - start) / 1000 + 30);
      gl.uniform2f(uMouse, mx, my);
      gl.uniform1f(uLens, lens);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      running = visible && !reduced;
      if (running) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !running && !reduced) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);
    running = true;
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
