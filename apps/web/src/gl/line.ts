import {
  currentTheme,
  mountShader,
  observeTheme,
  reducedMotion,
  rgb,
  tokenHex,
  tokenRgb,
  type Theme,
} from "./shader";

type V3 = [number, number, number];

type LineColors = {
  bgHex: string;
  bg: V3;
  routeStart: V3;
  routeMiddle: V3;
  routeEnd: V3;
  heading: V3;
};

const MAX_POINTS = 12;
const SPEED = 170;
const DWELL = 1.6;

const PALETTES = {
  dark: {
    bg: "#171614",
    routeStart: "#fd6802",
    routeMiddle: "#fd9102",
    routeEnd: "#fdb502",
    heading: "#f4eee3",
  },
  light: {
    bg: "#fffaf2",
    routeStart: "#bd4300",
    routeMiddle: "#a85200",
    routeEnd: "#945a00",
    heading: "#211d17",
  },
} as const;

function resolveLineColors(theme: Theme): LineColors {
  const fallback = PALETTES[theme];
  const bgHex = tokenHex("--page", fallback.bg);
  return {
    bgHex,
    bg: rgb(bgHex),
    routeStart: tokenRgb("--brand-text-start", fallback.routeStart),
    routeMiddle: tokenRgb("--brand-text-middle", fallback.routeMiddle),
    routeEnd: tokenRgb("--brand-text-end", fallback.routeEnd),
    heading: tokenRgb("--heading", fallback.heading),
  };
}

const FRAGMENT = `
uniform vec2 u_points[${MAX_POINTS}];
uniform float u_count;
uniform float u_active;
uniform vec2 u_bus;
uniform vec2 u_heading;
uniform float u_dpr;
uniform vec3 u_bg;
uniform vec3 u_brand_start;
uniform vec3 u_brand_middle;
uniform vec3 u_brand_end;
uniform vec3 u_stop;
uniform vec3 u_ring;
uniform vec3 u_bus_color;

vec3 brand(float x) {
  if (x < 0.55) return mix(u_brand_start, u_brand_middle, x / 0.55);
  return mix(u_brand_middle, u_brand_end, (x - 0.55) / 0.45);
}

float segment(vec2 q, vec2 a, vec2 b) {
  vec2 qa = q - a;
  vec2 ba = b - a;
  return length(qa - ba * clamp(dot(qa, ba) / max(dot(ba, ba), 1e-4), 0.0, 1.0));
}

float fill(float d, float r) {
  return 1.0 - smoothstep(r - 0.75, r + 0.75, d);
}

void main() {
  vec2 q = vec2(gl_FragCoord.x, u_resolution.y - gl_FragCoord.y);
  float route = 1e4;
  float stop = 1e4;
  float active = 1e4;
  vec3 routeColor = brand(gl_FragCoord.x / u_resolution.x);
  for (int i = 0; i < ${MAX_POINTS}; i++) {
    if (float(i) >= u_count) break;
    if (i > 0) route = min(route, segment(q, u_points[i - 1], u_points[i]));
    if (i > 0 && float(i) < u_count - 1.0) {
      float d = length(q - u_points[i]);
      stop = min(stop, d);
      if (float(i) == u_active) active = d;
    }
  }
  vec3 color = mix(u_bg, routeColor, fill(route, 3.0 * u_dpr));
  color = mix(color, u_ring, fill(stop, 10.0 * u_dpr));
  color = mix(color, u_stop, fill(stop, 5.5 * u_dpr));
  color = mix(color, routeColor, fill(active, 5.5 * u_dpr));

  vec2 span = u_heading * 10.0 * u_dpr;
  float bus = segment(q, u_bus - span, u_bus + span);
  color = mix(color, u_bg, fill(bus, 10.5 * u_dpr));
  color = mix(color, u_bus_color, fill(bus, 7.5 * u_dpr));

  gl_FragColor = vec4(color, 1.0);
}
`;

export function mountLine(
  canvas: HTMLCanvasElement,
  anchors: HTMLElement[],
  initialTheme?: Theme,
): () => void {
  let colors = resolveLineColors(initialTheme ?? currentTheme());
  let still = reducedMotion();
  let active = -1;

  const path = (el: HTMLCanvasElement, dpr: number) => {
    const box = el.getBoundingClientRect();
    const stops = anchors.map((a) => {
      const r = a.getBoundingClientRect();
      return [
        (r.left + r.width / 2 - box.left) * dpr,
        (r.top + r.height / 2 - box.top) * dpr,
      ] as [number, number];
    });
    const [first, last] = [stops[0], stops[stops.length - 1]];
    const vertical =
      stops.length > 1 &&
      Math.abs(stops[1][1] - first[1]) > Math.abs(stops[1][0] - first[0]);
    const w = box.width * dpr;
    const h = box.height * dpr;
    const start: [number, number] = vertical
      ? [first[0], 0]
      : [-30 * dpr, first[1]];
    const end: [number, number] = vertical
      ? [last[0], h]
      : [w + 30 * dpr, last[1]];
    return [start, ...stops, end];
  };

  const busAt = (points: [number, number][], seconds: number, dpr: number) => {
    const lengths = points
      .slice(1)
      .map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
    const legs = lengths.map((l) => l / Math.max(SPEED * dpr, 1e-4));
    const period =
      legs.reduce((a, b) => a + b, 0) + DWELL * Math.max(points.length - 2, 0);
    let t = still || period <= 0 ? legs[0] ?? 0 : seconds % period;
    for (let i = 0; i < lengths.length; i++) {
      const len = lengths[i];
      const [a, b] = [points[i], points[i + 1]];
      const heading =
        len > 1e-4 ? [(b[0] - a[0]) / len, (b[1] - a[1]) / len] : [1, 0];
      if (t <= legs[i]) {
        const k = legs[i] > 0 ? t / legs[i] : 0;
        return {
          x: a[0] + (b[0] - a[0]) * k,
          y: a[1] + (b[1] - a[1]) * k,
          heading,
        };
      }
      t -= legs[i];
      if (i < lengths.length - 1) {
        if (t <= DWELL) return { x: b[0], y: b[1], heading };
        t -= DWELL;
      }
    }
    const last = points[points.length - 1];
    return { x: last[0], y: last[1], heading: [1, 0] };
  };

  const shader = mountShader({
    canvas,
    fragment: FRAGMENT,
    fallback: () => colors.bgHex,
    animate: true,
    resize(gl, uniform, { dpr }) {
      gl.uniform1f(uniform("u_dpr"), dpr);
    },
    frame(gl, uniform, seconds) {
      gl.uniform3fv(uniform("u_bg"), colors.bg);
      gl.uniform3fv(uniform("u_brand_start"), colors.routeStart);
      gl.uniform3fv(uniform("u_brand_middle"), colors.routeMiddle);
      gl.uniform3fv(uniform("u_brand_end"), colors.routeEnd);
      gl.uniform3fv(uniform("u_stop"), colors.bg);
      gl.uniform3fv(uniform("u_ring"), colors.heading);
      gl.uniform3fv(uniform("u_bus_color"), colors.heading);

      const dpr = canvas.width / Math.max(canvas.clientWidth, 1);
      const points = path(canvas, dpr);
      const flat = new Float32Array(MAX_POINTS * 2);
      points.slice(0, MAX_POINTS).forEach((p, i) => flat.set(p, i * 2));
      gl.uniform2fv(uniform("u_points"), flat);
      gl.uniform1f(uniform("u_count"), Math.min(points.length, MAX_POINTS));
      gl.uniform1f(uniform("u_active"), active + 1);
      const bus = busAt(points, seconds, dpr);
      gl.uniform2f(uniform("u_bus"), bus.x, bus.y);
      gl.uniform2f(uniform("u_heading"), bus.heading[0], bus.heading[1]);
    },
  });

  const stopTheme = observeTheme((next) => {
    colors = resolveLineColors(next);
    shader.draw();
  });

  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const updateMotion = () => {
    still = motionPreference.matches;
    shader.draw();
  };
  motionPreference.addEventListener("change", updateMotion);

  const listeners = anchors
    .map((anchor, i) => {
      const link = anchor.closest("a");
      if (!link) return null;
      const enter = () => ((active = i), shader.draw());
      const leave = () => ((active = -1), shader.draw());
      link.addEventListener("pointerenter", enter);
      link.addEventListener("pointerleave", leave);
      link.addEventListener("focus", enter);
      link.addEventListener("blur", leave);
      return () => {
        link.removeEventListener("pointerenter", enter);
        link.removeEventListener("pointerleave", leave);
        link.removeEventListener("focus", enter);
        link.removeEventListener("blur", leave);
      };
    })
    .filter((off): off is () => void => off !== null);

  let cancelled = false;
  document.fonts.ready.then(() => {
    if (!cancelled) shader.draw();
  });

  return () => {
    cancelled = true;
    stopTheme();
    motionPreference.removeEventListener("change", updateMotion);
    listeners.forEach((off) => off());
    shader.destroy();
  };
}
