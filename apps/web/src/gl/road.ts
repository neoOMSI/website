import {
  currentTheme,
  mountShader,
  observeTheme,
  rgb,
  tokenHex,
  tokenRgb,
  type Shader,
  type Theme,
} from "./shader";

type V3 = [number, number, number];

type RoadColors = {
  bgHex: string;
  bg: V3;
  brandStart: V3;
  brandMiddle: V3;
  brandEnd: V3;
};

const TAN = 0.36;
const LIFT = 0.03;

const PALETTES = {
  dark: {
    bg: "#171614",
    brandStart: "#fd6802",
    brandMiddle: "#fd9102",
    brandEnd: "#fdb502",
  },
  light: {
    bg: "#fffaf2",
    brandStart: "#e05a00",
    brandMiddle: "#d98200",
    brandEnd: "#bf9200",
  },
} as const;

function resolveRoadColors(theme: Theme): RoadColors {
  const fallback = PALETTES[theme];
  const bgHex = tokenHex("--page", fallback.bg);
  return {
    bgHex,
    bg: rgb(bgHex),
    brandStart: tokenRgb("--brand-start", fallback.brandStart),
    brandMiddle: tokenRgb("--brand-middle", fallback.brandMiddle),
    brandEnd: tokenRgb("--brand-end", fallback.brandEnd),
  };
}

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const scale = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const cross = (a: V3, b: V3): V3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const norm = (a: V3) => scale(a, 1 / Math.hypot(...a));

const FRAGMENT = `
uniform vec3 u_eye;
uniform vec3 u_forward;
uniform vec3 u_right;
uniform vec3 u_up;
uniform float u_offset;
uniform vec3 u_bg;
uniform vec3 u_brand_start;
uniform vec3 u_brand_middle;
uniform vec3 u_brand_end;

vec3 brand(float x) {
  if (x < 0.55) return mix(u_brand_start, u_brand_middle, x / 0.55);
  return mix(u_brand_middle, u_brand_end, (x - 0.55) / 0.45);
}

float stripe(float x, float centre, float w) {
#ifdef HAS_DERIVATIVES
  float aa = fwidth(x);
#else
  float aa = 0.02;
#endif
  return 1.0 - smoothstep(w - aa, w + aa, abs(x - centre));
}

void main() {
  vec2 ndc = gl_FragCoord.xy / u_resolution * 2.0 - 1.0;
  vec3 ray = normalize(u_forward + ndc.x * ${TAN} * (u_resolution.x / u_resolution.y) * u_right + ndc.y * ${TAN} * u_up);
  vec3 color = u_bg;
  if (ray.y < -0.035) {
    vec3 p = u_eye - ray * (u_eye.y / ray.y);
    float roadX = p.x - u_offset;
    float lines = stripe(p.z, 2.25, 0.03) + stripe(p.z, -5.6, 0.03) + stripe(p.z, -1.85, 0.05) * step(fract(roadX / 9.0), 0.34);
    float distance = length(p.xz - u_eye.xz);
    float fade = (1.0 - smoothstep(4.0, 12.0, abs(p.z + 1.6))) * (1.0 - smoothstep(30.0, 70.0, abs(p.x))) * (1.0 - smoothstep(24.0, 80.0, distance));
    color = mix(u_bg, brand(gl_FragCoord.x / u_resolution.x), clamp(lines, 0.0, 1.0) * fade);
  }
  gl_FragColor = vec4(color, 1.0);
}
`;

function camera(aspect: number) {
  const wide = aspect > 1.15;
  const fit = (half: number) => half / (TAN * Math.min(aspect, 1.9));
  const back = norm([0.95, 0.16, 0.62]);
  const dist = wide ? Math.max(fit(10.5), 14) : Math.max(fit(4.6), 12);
  const height = 2 * dist * TAN;
  const side = norm(cross(scale(back, -1), [0, 1, 0]));
  const target = add(
    add([2.4, 1.5, 0], scale(side, wide ? -0.05 * height * aspect : 0)),
    [0, ((wide ? 0.17 : 0.22) - LIFT) * height, 0],
  );
  const forward = scale(back, -1);
  const right = norm(cross(forward, [0, 1, 0]));
  return {
    eye: add(target, scale(back, dist)),
    forward,
    right,
    up: cross(right, forward),
  };
}

export function mountRoad(
  canvas: HTMLCanvasElement,
  initialTheme?: Theme,
): Shader {
  let colors = resolveRoadColors(initialTheme ?? currentTheme());

  const shader = mountShader({
    canvas,
    fragment: FRAGMENT,
    fallback: () => colors.bgHex,
    derivatives: true,
    resize(gl, uniform, { width, height }) {
      const view = camera(width / height);
      gl.uniform3fv(uniform("u_eye"), view.eye);
      gl.uniform3fv(uniform("u_forward"), view.forward);
      gl.uniform3fv(uniform("u_right"), view.right);
      gl.uniform3fv(uniform("u_up"), view.up);
    },
    frame(gl, uniform, offset) {
      gl.uniform3fv(uniform("u_bg"), colors.bg);
      gl.uniform3fv(uniform("u_brand_start"), colors.brandStart);
      gl.uniform3fv(uniform("u_brand_middle"), colors.brandMiddle);
      gl.uniform3fv(uniform("u_brand_end"), colors.brandEnd);
      gl.uniform1f(uniform("u_offset"), offset);
    },
  });

  const stopTheme = observeTheme((next) => {
    colors = resolveRoadColors(next);
    shader.draw();
  });

  return {
    draw: shader.draw,
    setFrameTime: shader.setFrameTime,
    destroy() {
      stopTheme();
      shader.destroy();
    },
  };
}
