import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";
import "./CrystalizedBall.css";

const vertex = `#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

const fragment = `#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform float uTime;
uniform vec3 uColor;
uniform vec3 uGlowColor;
uniform float uFill;
uniform float uParticleCount;
out vec4 fragColor;

uint scramble(uint v) {
  v = v * 747796405u + 2891336453u;
  uint w = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return (w >> 22u) ^ w;
}
float random(uint v) { return float(scramble(v)) * (1.0/4294967295.0); }

void main() {
  vec2 p = (gl_FragCoord.xy - uResolution * 0.5) / min(uResolution.x, uResolution.y);
  float r = length(p);
  float R = 0.42;

  vec3 col = vec3(0.0);

  // rim
  float rim = exp(-pow((r - R) * 18.0, 2.0));
  col += uColor * rim * 0.9;

  // glow interior
  float inside = smoothstep(R, R * 0.4, r);
  col += uGlowColor * inside * 0.15 * uFill;

  // partículas
  float angle = atan(p.y, p.x);
  float bands = 40.0;
  float band = floor(angle * bands / 6.2831853);
  float bandF = fract(angle * bands / 6.2831853);
  float seed = band * 13.7 + uTime * 0.3;
  float jitter = (random(uint(seed * 100.0)) - 0.5) * 0.15;
  float rBand = R + jitter * 0.05;
  float d = abs(r - rBand);
  float sparkle = exp(-d * d / 0.0004) * (0.5 + 0.5 * sin(uTime * 3.0 + band));
  col += uColor * sparkle * 0.6;

  // brillo central
  col += uGlowColor * exp(-r * r * 8.0) * 0.2;

  float alpha = clamp(length(col), 0.0, 1.0);
  fragColor = vec4(col, alpha);
}
`;

export default function CrystalizedBall({
  color = "#00eaff",
  glowColor = "#0055ff",
  fill = 0.5,
  particleCount = 15000,
  className = "",
  style,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const renderer = new Renderer({ dpr: Math.min(window.devicePixelRatio || 1, 1.5), alpha: true, premultipliedAlpha: true });
    const gl = renderer.gl;
    if (!renderer.isWebgl2) return;

    gl.clearColor(0, 0, 0, 0);
    const canvas = gl.canvas;
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    container.appendChild(canvas);

    const toRgb = (hex) => {
      const n = parseInt(hex.replace("#", ""), 16);
      return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
    };

    const uniforms = {
      uResolution: { value: [1, 1] },
      uTime: { value: 0 },
      uColor: { value: toRgb(color) },
      uGlowColor: { value: toRgb(glowColor) },
      uFill: { value: fill },
      uParticleCount: { value: particleCount },
    };

    const mesh = new Mesh(gl, {
      geometry: new Triangle(gl),
      program: new Program(gl, { vertex, fragment, uniforms, depthTest: false, depthWrite: false }),
    });

    let raf = 0;
    let last = performance.now();
    let visible = true;

    const resize = () => {
      const w = Math.max(1, container.clientWidth);
      const h = Math.max(1, container.clientHeight);
      renderer.setSize(w, h);
      uniforms.uResolution.value = [w, h];
    };

    const frame = (now) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      uniforms.uTime.value += dt;
      renderer.render({ scene: mesh });
      if (visible) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(container);

    resize();
    start();

    return () => {
      visible = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };
  }, [color, glowColor, fill, particleCount]);

  return <div ref={ref} className={`crystalized-ball ${className}`.trim()} style={style} {...rest} />;
}
