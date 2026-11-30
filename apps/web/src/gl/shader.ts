export type Theme = "dark" | "light";
export type Uniform = (name: string) => WebGLUniformLocation | null;
export type Size = { width: number; height: number; dpr: number };

export interface ShaderSpec {
  canvas: HTMLCanvasElement;
  fragment: string;
  fallback: () => string;
  derivatives?: boolean;
  animate?: boolean;
  resize?: (gl: WebGLRenderingContext, uniform: Uniform, size: Size) => void;
  frame?: (
    gl: WebGLRenderingContext,
    uniform: Uniform,
    seconds: number,
  ) => void;
}

export interface Shader {
  draw: () => void;
  setFrameTime: (time: number) => void;
  destroy: () => void;
}

const VERTEX =
  "attribute vec2 a_position; void main() { gl_Position = vec4(a_position, 0.0, 1.0); }";

export const reducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const currentTheme = (): Theme =>
  typeof document !== "undefined" &&
  document.documentElement.dataset.theme === "light"
    ? "light"
    : "dark";

export function observeTheme(onChange: (theme: Theme) => void): () => void {
  let latest = currentTheme();
  const notify = () => {
    const next = currentTheme();
    if (next === latest) return;
    latest = next;
    onChange(next);
  };
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  const onEvent = (e: Event) => {
    const detail = (e as CustomEvent<Theme | undefined>).detail;
    if (detail === "dark" || detail === "light") {
      if (detail === latest) return;
      latest = detail;
      onChange(detail);
      return;
    }
    notify();
  };
  window.addEventListener("neoomsi:theme", onEvent);
  return () => {
    observer.disconnect();
    window.removeEventListener("neoomsi:theme", onEvent);
  };
}

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

export function rgb(hex: string): [number, number, number] {
  const value = parseInt(hex.slice(1), 16);
  return [
    ((value >> 16) & 0xff) / 255,
    ((value >> 8) & 0xff) / 255,
    (value & 0xff) / 255,
  ];
}

export function tokenHex(name: string, fallback: string): string {
  if (typeof document !== "undefined") {
    const value = getComputedStyle(document.documentElement)
      .getPropertyValue(name)
      .trim();
    if (HEX_COLOR.test(value)) return value;
  }
  return fallback;
}

export function tokenRgb(
  name: string,
  fallback: string,
): [number, number, number] {
  return rgb(tokenHex(name, fallback));
}

function header(gl: WebGLRenderingContext, derivatives?: boolean) {
  const highp = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
  const extension =
    derivatives && gl.getExtension("OES_standard_derivatives")
      ? "#extension GL_OES_standard_derivatives : enable\n#define HAS_DERIVATIVES\n"
      : "";
  return `${extension}precision ${highp && highp.precision > 0 ? "highp" : "mediump"} float;
uniform vec2 u_resolution;
`;
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
  console.warn(gl.getShaderInfoLog(shader));
  gl.deleteShader(shader);
  return null;
}

function link(gl: WebGLRenderingContext, fragment: string) {
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragment);
  const program = vs && fs ? gl.createProgram() : null;
  if (!program || !vs || !fs) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  // Individual shaders are no longer needed once linked into the program.
  if (vs) gl.deleteShader(vs);
  if (fs) gl.deleteShader(fs);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program;
  gl.deleteProgram(program);
  return null;
}

export function mountShader(spec: ShaderSpec): Shader {
  const { canvas } = spec;
  const parent = canvas.parentElement;
  const noop: Shader = {
    draw() {},
    setFrameTime() {},
    destroy() {},
  };
  if (!parent) return noop;

  const paintFallback = () => {
    const width = parent.clientWidth;
    const height = parent.clientHeight;
    if (!width || !height) return;
    canvas.width = width;
    canvas.height = height;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = spec.fallback();
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  };

  const gl = canvas.getContext("webgl", {
    antialias: false,
  }) as WebGLRenderingContext | null;
  if (!gl) {
    paintFallback();
    const ro = new ResizeObserver(paintFallback);
    ro.observe(parent);
    return {
      draw: paintFallback,
      setFrameTime() {},
      destroy() {
        ro.disconnect();
      },
    };
  }

  let program: WebGLProgram | null = null;
  let buffer: WebGLBuffer | null = null;
  const setup = () => {
    program = link(gl, header(gl, spec.derivatives) + spec.fragment);
    if (!program) return false;
    gl.useProgram(program);
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const position = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    return true;
  };
  if (!setup()) {
    paintFallback();
    return noop;
  }

  const uniform: Uniform = (name) =>
    program ? gl.getUniformLocation(program, name) : null;

  let size: Size = { width: 0, height: 0, dpr: 1 };
  let seconds = 0;

  const draw = () => {
    if (!program || !size.width || !size.height) return;
    spec.frame?.(gl, uniform, seconds);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const resize = () => {
    const width = parent.clientWidth;
    const height = parent.clientHeight;
    if (!program || !width || !height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    size = { width: canvas.width, height: canvas.height, dpr };
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniform("u_resolution"), canvas.width, canvas.height);
    spec.resize?.(gl, uniform, size);
    draw();
  };
  resize();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(parent);

  const animationEnabled = !!spec.animate;
  let visible = false;
  let raf = 0;
  let previous = 0;
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const loop = (now: number) => {
    if (previous) seconds += (now - previous) / 1000;
    previous = now;
    draw();
    raf = requestAnimationFrame(loop);
  };
  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    previous = 0;
  };
  const start = () => {
    if (!visible || !animationEnabled || motionPreference.matches || raf) return;
    previous = 0;
    raf = requestAnimationFrame(loop);
  };
  const updateMotion = () => {
    if (!visible || !animationEnabled || motionPreference.matches) stop();
    else start();
  };
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateMotion();
  });
  intersectionObserver.observe(canvas);
  motionPreference.addEventListener("change", updateMotion);

  const lost = (e: Event) => {
    e.preventDefault();
    stop();
    program = null;
    buffer = null;
  };
  const restored = () => {
    if (setup()) {
      resize();
      updateMotion();
    }
  };
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", restored);

  return {
    draw,
    setFrameTime(time) {
      seconds = time;
      draw();
    },
    destroy() {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      motionPreference.removeEventListener("change", updateMotion);
      stop();
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      program = null;
      buffer = null;
    },
  };
}
