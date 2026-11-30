export function finiteNumber(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;
}

export function safeInteger(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= min && value <= max;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function hasOnlyKeys(value: Record<string, unknown>, allowed: readonly string[]): boolean {
  return Object.keys(value).every((key) => allowed.includes(key));
}

export const HISTOGRAM_BUCKETS = [
  "under_8ms",
  "8_12ms",
  "12_17ms",
  "17_25ms",
  "25_33ms",
  "33_50ms",
  "50_100ms",
  "over_100ms",
] as const;

export const HITCH_SIZE_BUCKETS = ["33_50ms", "50_100ms", "100_250ms", "over_250ms"] as const;

export type HistogramBucket = (typeof HISTOGRAM_BUCKETS)[number];
export type Histogram = Record<HistogramBucket, number>;
export type HitchSizeBucket = (typeof HITCH_SIZE_BUCKETS)[number];
export type HitchSizeBuckets = Record<HitchSizeBucket, number>;

export interface FrameDistribution {
  frames: number;
  mean_ms: number;
  p50_ms: number;
  p95_ms: number;
  p99_ms: number;
  max_ms: number;
}

export interface FrameDistributionV3Optional extends FrameDistribution {
  p99_9_ms?: number;
  low_1pct_fps?: number;
  low_01pct_fps?: number;
  histogram?: Histogram;
}

export interface FrameDistributionV3 extends FrameDistribution {
  p99_9_ms: number;
  low_1pct_fps: number;
  low_01pct_fps: number;
  histogram: Histogram;
}

export interface StageTiming {
  stage: string;
  mean_ms_per_frame: number;
}

export interface StageHistogram {
  stage: string;
  mean_ms: number;
  p95_ms: number;
  max_ms: number;
}

export interface LimitShare {
  gpu: number;
  cpu: number;
  cap: number;
  sim: number;
  mixed: number;
}

export interface FrameSplitMs {
  work: number;
  wait: number;
  gap: number;
  outside: number;
}

export interface BuildInfo {
  commit: string;
  profile: string;
  features: string[];
}

export type PlatformOs = "windows" | "macos" | "linux" | "freebsd" | "unknown";

export interface PlatformInfoV2 {
  os: PlatformOs;
  arch: string;
  logical_threads: number;
  memory_mb: number | null;
}

export interface PlatformInfoV3 extends PlatformInfoV2 {
  os_version: string | null;
  cpu: string | null;
  physical_cores: number | null;
}

export interface GpuInfoV2 {
  adapter: string;
  backend: string;
  type: string;
  vendor: string;
  driver: string;
  driver_info: string;
}

export interface GpuInfoV3 extends GpuInfoV2 {
  vram_mb?: number | null;
}

export type ResolutionClass = "below_720p" | "720p" | "1080p" | "1440p" | "2160p" | "above_2160p";
export type WindowMode = "fullscreen" | "borderless" | "windowed";
export type ResolutionPair = [number, number];

export interface DisplayInfoV2 {
  resolution_class: ResolutionClass | null;
  vsync: boolean | null;
}

export interface DisplayInfoV3 extends DisplayInfoV2 {
  window_mode: WindowMode | null;
  refresh_rate_hz: number | null;
  render_resolution: ResolutionPair | null;
  output_resolution: ResolutionPair | null;
  hdr: boolean;
}

export type QualityPreset = "custom" | "low" | "medium" | "high" | "ultra";
export type GraphicsSettingsKey =
  | "graphics"
  | "msaa"
  | "post_aa"
  | "upscaler"
  | "render_scale"
  | "shadows"
  | "ssao"
  | "reflections"
  | "vsync"
  | "max_fps";
export type GraphicsSettings = Partial<Record<GraphicsSettingsKey, string | boolean | number>>;

export interface WarmupInfo {
  seconds_excluded: number;
  stats_exclude_warmup: boolean;
  first_30s_frame: FrameDistributionV3Optional | null;
}

export interface MemoryInfo {
  peak_process_ram_mb: number | null;
}

export interface LimiterInfo {
  active: boolean;
  paced_frame_share: number;
}

export interface HitchCause {
  cause: string;
  share: number;
  mean_ms: number;
}

export interface SlowestHitch {
  cause: string;
  ms: number;
}

export interface HitchesInfoV2 {
  count: number;
  per_minute: number;
  mean_ms: number;
  limit_share: LimitShare;
  causes: HitchCause[];
}

export interface HitchesInfoV3 extends HitchesInfoV2 {
  size_buckets: HitchSizeBuckets;
  slowest: SlowestHitch[];
}

export interface SceneInfoV2 {
  instances: Record<string, number>;
  traffic: Record<string, number>;
  people: Record<string, number>;
}

export interface SceneInfoV3 extends SceneInfoV2 {
  vehicles_avg: number;
  vehicles_max: number;
  people_avg: number;
  people_max: number;
  time_of_day?: string;
  rain: boolean;
}

export interface GpuPassTiming {
  pass: string;
  mean_ms: number;
  samples: number;
}

export interface SegmentReportV2 {
  frame: FrameDistribution;
  top_frame_stages: StageTiming[];
}

export interface SegmentReportV3 {
  frame: FrameDistributionV3Optional;
  top_frame_stages: StageTiming[];
}

export interface TelemetryReportV2 {
  schema: 2;
  game_version: string;
  platform: PlatformInfoV2;
  gpu: GpuInfoV2 | null;
  display: DisplayInfoV2;
  preset: QualityPreset;
  graphics_settings: GraphicsSettings;
  session_seconds: number;
  average_fps: number;
  frame: FrameDistribution;
  slow_frames_over_33ms: number;
  slow_frames_over_50ms: number;
  limit_share: LimitShare;
  frame_split_ms: FrameSplitMs;
  stages: StageHistogram[];
  waits: StageHistogram[];
  hitches: HitchesInfoV2;
  scene: SceneInfoV2;
  top_frame_stages: StageTiming[];
  top_gpu_passes: GpuPassTiming[];
  segments: Record<string, SegmentReportV2>;
}

export interface TelemetryReportV3 {
  schema: 3;
  game_version: string;
  build: BuildInfo;
  platform: PlatformInfoV3;
  gpu: GpuInfoV3 | null;
  display: DisplayInfoV3;
  preset: QualityPreset;
  graphics_settings: GraphicsSettings;
  session_seconds: number;
  average_fps: number;
  low_1pct_fps: number;
  low_01pct_fps: number;
  frame: FrameDistributionV3;
  slow_frames_over_33ms: number;
  slow_frames_over_50ms: number;
  warmup: WarmupInfo;
  memory: MemoryInfo;
  limiter: LimiterInfo;
  limit_share: LimitShare;
  frame_split_ms: FrameSplitMs;
  stages: StageHistogram[];
  waits: StageHistogram[];
  hitches: HitchesInfoV3;
  scene: SceneInfoV3;
  top_frame_stages: StageTiming[];
  top_gpu_passes: GpuPassTiming[];
  segments: Record<string, SegmentReportV3>;
}

export type TelemetryReport = TelemetryReportV2 | TelemetryReportV3;
export type ValidatedReport = TelemetryReport;

export function isHistogram(value: unknown): value is Histogram {
  if (!isRecord(value)) return false;
  return (
    hasOnlyKeys(value, HISTOGRAM_BUCKETS) &&
    Object.keys(value).length === HISTOGRAM_BUCKETS.length &&
    HISTOGRAM_BUCKETS.every((k) => safeInteger(value[k], 0, 10_000_000))
  );
}

export function isDistribution(value: unknown, schema = 2): boolean {
  if (!isRecord(value)) return false;
  const baseKeys = ["frames", "mean_ms", "p50_ms", "p95_ms", "p99_ms", "max_ms"] as const;
  const hasBase =
    safeInteger(value.frames, 0, 10_000_000) &&
    finiteNumber(value.mean_ms, 0, 10_000) &&
    finiteNumber(value.p50_ms, 0, 10_000) &&
    finiteNumber(value.p95_ms, 0, 10_000) &&
    finiteNumber(value.p99_ms, 0, 10_000) &&
    finiteNumber(value.max_ms, 0, 10_000);
  if (!hasBase) return false;

  if (schema === 2) {
    return hasOnlyKeys(value, baseKeys);
  }
  const allowedKeys3 = [...baseKeys, "p99_9_ms", "low_1pct_fps", "low_01pct_fps", "histogram"] as const;
  if (!hasOnlyKeys(value, allowedKeys3)) return false;
  if (value.p99_9_ms !== undefined && !finiteNumber(value.p99_9_ms, 0, 10_000)) return false;
  if (value.low_1pct_fps !== undefined && !finiteNumber(value.low_1pct_fps, 0, 100_000)) return false;
  if (value.low_01pct_fps !== undefined && !finiteNumber(value.low_01pct_fps, 0, 100_000)) return false;
  if (value.histogram !== undefined && !isHistogram(value.histogram)) return false;
  return true;
}

export function isStageList(value: unknown, maxLen = 12): value is StageTiming[] {
  return (
    Array.isArray(value) &&
    value.length <= maxLen &&
    value.every((stage) => {
      if (!isRecord(stage)) return false;
      return (
        hasOnlyKeys(stage, ["stage", "mean_ms_per_frame"]) &&
        typeof stage.stage === "string" &&
        /^[a-zA-Z0-9_. +:-]{1,80}$/.test(stage.stage) &&
        finiteNumber(stage.mean_ms_per_frame, 0, 10_000)
      );
    })
  );
}

export function isStageHistList(value: unknown, maxLen = 16): value is StageHistogram[] {
  return (
    Array.isArray(value) &&
    value.length <= maxLen &&
    value.every((stage) => {
      if (!isRecord(stage)) return false;
      return (
        hasOnlyKeys(stage, ["stage", "mean_ms", "p95_ms", "max_ms"]) &&
        typeof stage.stage === "string" &&
        /^[a-zA-Z0-9_. +:-]{1,80}$/.test(stage.stage) &&
        finiteNumber(stage.mean_ms, 0, 10_000) &&
        finiteNumber(stage.p95_ms, 0, 10_000) &&
        finiteNumber(stage.max_ms, 0, 10_000)
      );
    })
  );
}

export function isLimitShare(value: unknown): value is LimitShare {
  if (!isRecord(value)) return false;
  const keys = ["gpu", "cpu", "cap", "sim", "mixed"] as const;
  return hasOnlyKeys(value, keys) && keys.every((k) => finiteNumber(value[k], 0, 1.05));
}

export const SCHEMA_2_KEYS = [
  "schema",
  "game_version",
  "platform",
  "gpu",
  "display",
  "preset",
  "graphics_settings",
  "session_seconds",
  "average_fps",
  "frame",
  "slow_frames_over_33ms",
  "slow_frames_over_50ms",
  "limit_share",
  "frame_split_ms",
  "stages",
  "waits",
  "hitches",
  "scene",
  "top_frame_stages",
  "top_gpu_passes",
  "segments",
] as const;

export const SCHEMA_3_KEYS = [
  ...SCHEMA_2_KEYS,
  "build",
  "low_1pct_fps",
  "low_01pct_fps",
  "warmup",
  "memory",
  "limiter",
] as const;

export function validReport(value: unknown): value is ValidatedReport {
  if (!isRecord(value)) return false;

  if (value.schema !== 2 && value.schema !== 3) return false;
  const schema = value.schema;

  if (!hasOnlyKeys(value, schema === 3 ? SCHEMA_3_KEYS : SCHEMA_2_KEYS)) return false;
  if (typeof value.game_version !== "string" || value.game_version.length > 64) return false;
  if (!safeInteger(value.session_seconds, 0, 7 * 24 * 3600)) return false;
  if (!finiteNumber(value.average_fps, 0, 100_000)) return false;
  if (schema === 3) {
    if (!finiteNumber(value.low_1pct_fps, 0, 100_000) || !finiteNumber(value.low_01pct_fps, 0, 100_000)) {
      return false;
    }
  }
  if (!safeInteger(value.slow_frames_over_33ms, 0, 10_000_000)) return false;
  if (!safeInteger(value.slow_frames_over_50ms, 0, 10_000_000)) return false;
  if (!isDistribution(value.frame, schema)) return false;
  if (schema === 3) {
    const f = value.frame as Record<string, unknown>;
    if (
      f.p99_9_ms === undefined ||
      f.low_1pct_fps === undefined ||
      f.low_01pct_fps === undefined ||
      f.histogram === undefined
    ) {
      return false;
    }
  }
  if (!isLimitShare(value.limit_share)) return false;

  if (schema === 3) {
    const b = value.build;
    if (!isRecord(b) || !hasOnlyKeys(b, ["commit", "profile", "features"])) {
      return false;
    }
    if (typeof b.commit !== "string" || !/^[0-9a-fA-F]{1,40}$/.test(b.commit)) return false;
    if (typeof b.profile !== "string" || !/^[a-zA-Z0-9_-]{1,16}$/.test(b.profile)) return false;
    if (
      !Array.isArray(b.features) ||
      b.features.length > 8 ||
      !b.features.every((feat) => typeof feat === "string" && /^[a-zA-Z0-9_-]{1,32}$/.test(feat))
    ) {
      return false;
    }
  }

  const p = value.platform;
  if (!isRecord(p)) return false;
  const platformKeys =
    schema === 3
      ? ["os", "os_version", "arch", "cpu", "logical_threads", "physical_cores", "memory_mb"]
      : ["os", "arch", "logical_threads", "memory_mb"];
  if (!hasOnlyKeys(p, platformKeys)) return false;
  if (
    !(["windows", "macos", "linux", "freebsd", "unknown"] as unknown[]).includes(p.os) ||
    typeof p.arch !== "string" ||
    !/^[a-zA-Z0-9_]{1,24}$/.test(p.arch) ||
    !safeInteger(p.logical_threads, 0, 1024) ||
    (p.memory_mb !== null && !safeInteger(p.memory_mb, 0, 10_000_000))
  ) {
    return false;
  }
  if (schema === 3) {
    if (p.os_version !== null && (typeof p.os_version !== "string" || p.os_version.length > 64)) return false;
    if (p.cpu !== null && (typeof p.cpu !== "string" || p.cpu.length > 64)) return false;
    if (p.physical_cores !== null && !safeInteger(p.physical_cores, 0, 1024)) return false;
  }

  if (value.gpu !== null) {
    if (!isRecord(value.gpu)) return false;
    const g = value.gpu;
    const gpuKeys =
      schema === 3
        ? ["adapter", "backend", "type", "vendor", "driver", "driver_info", "vram_mb"]
        : ["adapter", "backend", "type", "vendor", "driver", "driver_info"];
    if (!hasOnlyKeys(g, gpuKeys)) return false;
    if (typeof g.adapter !== "string" || g.adapter.length > 160) return false;
    if (typeof g.backend !== "string" || g.backend.length > 16) return false;
    if (typeof g.type !== "string" || g.type.length > 24) return false;
    if (typeof g.vendor !== "string" || !/^[a-zA-Z0-9_#x]{1,16}$/.test(g.vendor)) return false;
    if (typeof g.driver !== "string" || g.driver.length > 64) return false;
    if (typeof g.driver_info !== "string" || g.driver_info.length > 64) return false;
    if (schema === 3 && g.vram_mb !== undefined && g.vram_mb !== null && !safeInteger(g.vram_mb, 0, 1_000_000)) {
      return false;
    }
  }

  const disp = value.display;
  if (!isRecord(disp)) return false;
  const displayKeys =
    schema === 3
      ? ["resolution_class", "vsync", "window_mode", "refresh_rate_hz", "render_resolution", "output_resolution", "hdr"]
      : ["resolution_class", "vsync"];
  if (!hasOnlyKeys(disp, displayKeys)) return false;
  if (
    disp.resolution_class !== null &&
    !(["below_720p", "720p", "1080p", "1440p", "2160p", "above_2160p"] as unknown[]).includes(
      disp.resolution_class,
    )
  ) {
    return false;
  }
  if (disp.vsync !== null && typeof disp.vsync !== "boolean") return false;
  if (schema === 3) {
    if (
      disp.window_mode !== null &&
      (typeof disp.window_mode !== "string" || !["fullscreen", "borderless", "windowed"].includes(disp.window_mode))
    ) {
      return false;
    }
    if (disp.refresh_rate_hz !== null && !safeInteger(disp.refresh_rate_hz, 0, 1000)) return false;
    const isResPair = (val: unknown) =>
      val === null ||
      (Array.isArray(val) && val.length === 2 && safeInteger(val[0], 1, 32768) && safeInteger(val[1], 1, 32768));
    if (!isResPair(disp.render_resolution) || !isResPair(disp.output_resolution)) return false;
    if (typeof disp.hdr !== "boolean") return false;
  }

  if (typeof value.preset !== "string" || !["custom", "low", "medium", "high", "ultra"].includes(value.preset)) {
    return false;
  }

  const settings = value.graphics_settings;
  if (!isRecord(settings) || Object.keys(settings).length > 10) {
    return false;
  }
  const allowedSettings = [
    "graphics",
    "msaa",
    "post_aa",
    "upscaler",
    "render_scale",
    "shadows",
    "ssao",
    "reflections",
    "vsync",
    "max_fps",
  ];
  if (
    !Object.entries(settings).every(
      ([key, setting]) =>
        allowedSettings.includes(key) &&
        ((typeof setting === "string" && setting.length <= 32) ||
          typeof setting === "boolean" ||
          (typeof setting === "number" && Number.isFinite(setting) && Math.abs(setting) <= 10_000)),
    )
  ) {
    return false;
  }

  const split = value.frame_split_ms;
  if (!isRecord(split)) return false;
  const splitKeys = ["work", "wait", "gap", "outside"];
  if (!hasOnlyKeys(split, splitKeys) || !splitKeys.every((k) => finiteNumber(split[k], 0, 10_000))) return false;

  if (!isStageHistList(value.stages, 16) || !isStageHistList(value.waits, 16)) return false;

  if (schema === 3) {
    const w = value.warmup;
    if (!isRecord(w) || !hasOnlyKeys(w, ["seconds_excluded", "stats_exclude_warmup", "first_30s_frame"])) {
      return false;
    }
    if (!safeInteger(w.seconds_excluded, 0, 10_000)) return false;
    if (typeof w.stats_exclude_warmup !== "boolean") return false;
    if (w.first_30s_frame !== null && !isDistribution(w.first_30s_frame, 3)) return false;

    const m = value.memory;
    if (!isRecord(m) || !hasOnlyKeys(m, ["peak_process_ram_mb"])) return false;
    if (m.peak_process_ram_mb !== null && !safeInteger(m.peak_process_ram_mb, 0, 10_000_000)) return false;

    const lim = value.limiter;
    if (!isRecord(lim) || !hasOnlyKeys(lim, ["active", "paced_frame_share"])) {
      return false;
    }
    if (typeof lim.active !== "boolean") return false;
    if (!finiteNumber(lim.paced_frame_share, 0, 1.05)) return false;
  }

  const h = value.hitches;
  if (!isRecord(h)) return false;
  const hitchKeys =
    schema === 3
      ? ["count", "per_minute", "mean_ms", "limit_share", "causes", "size_buckets", "slowest"]
      : ["count", "per_minute", "mean_ms", "limit_share", "causes"];
  if (!hasOnlyKeys(h, hitchKeys)) return false;
  if (
    !safeInteger(h.count, 0, 10_000_000) ||
    !finiteNumber(h.per_minute, 0, 10_000) ||
    !finiteNumber(h.mean_ms, 0, 10_000)
  ) {
    return false;
  }
  if (!isLimitShare(h.limit_share)) return false;
  if (
    !Array.isArray(h.causes) ||
    h.causes.length > 8 ||
    !h.causes.every((cause) => {
      if (!isRecord(cause)) return false;
      return (
        hasOnlyKeys(cause, ["cause", "share", "mean_ms"]) &&
        typeof cause.cause === "string" &&
        /^[a-zA-Z0-9_. +:() -]{1,80}$/.test(cause.cause) &&
        finiteNumber(cause.share, 0, 1.05) &&
        finiteNumber(cause.mean_ms, 0, 10_000)
      );
    })
  ) {
    return false;
  }
  if (schema === 3) {
    const sb = h.size_buckets;
    if (!isRecord(sb)) return false;
    if (
      !hasOnlyKeys(sb, HITCH_SIZE_BUCKETS) ||
      Object.keys(sb).length !== HITCH_SIZE_BUCKETS.length ||
      !HITCH_SIZE_BUCKETS.every((k) => safeInteger(sb[k], 0, 10_000_000))
    ) {
      return false;
    }
    if (
      !Array.isArray(h.slowest) ||
      h.slowest.length > 3 ||
      !h.slowest.every((slow) => {
        if (!isRecord(slow)) return false;
        return (
          hasOnlyKeys(slow, ["cause", "ms"]) &&
          typeof slow.cause === "string" &&
          /^[a-zA-Z0-9_. +:() -]{1,80}$/.test(slow.cause) &&
          finiteNumber(slow.ms, 0, 100_000)
        );
      })
    ) {
      return false;
    }
  }

  const sc = value.scene;
  if (!isRecord(sc)) return false;
  const sceneKeys =
    schema === 3
      ? ["instances", "traffic", "people", "vehicles_avg", "vehicles_max", "people_avg", "people_max", "time_of_day", "rain"]
      : ["instances", "traffic", "people"];
  if (!hasOnlyKeys(sc, sceneKeys)) return false;
  for (const name of ["instances", "traffic", "people"]) {
    const group = sc[name];
    if (!isRecord(group)) return false;
    for (const [k, v] of Object.entries(group)) {
      if (typeof k !== "string" || k.length > 32 || !finiteNumber(v, 0, 1.05)) return false;
    }
  }
  if (schema === 3) {
    if (!finiteNumber(sc.vehicles_avg, 0, 100_000)) return false;
    if (!safeInteger(sc.vehicles_max, 0, 100_000)) return false;
    if (!finiteNumber(sc.people_avg, 0, 100_000)) return false;
    if (!safeInteger(sc.people_max, 0, 100_000)) return false;
    if (sc.time_of_day !== undefined && (typeof sc.time_of_day !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(sc.time_of_day))) {
      return false;
    }
    if (typeof sc.rain !== "boolean") return false;
  }

  if (!isStageList(value.top_frame_stages, 12)) return false;

  if (
    !Array.isArray(value.top_gpu_passes) ||
    value.top_gpu_passes.length > 16 ||
    !value.top_gpu_passes.every((pass) => {
      if (!isRecord(pass)) return false;
      return (
        hasOnlyKeys(pass, ["pass", "mean_ms", "samples"]) &&
        typeof pass.pass === "string" &&
        (pass.pass === "(all passes)" || pass.pass === "(sum of passes)" || /^[a-zA-Z0-9_. +:()-]{1,80}$/.test(pass.pass)) &&
        finiteNumber(pass.mean_ms, 0, 10_000) &&
        safeInteger(pass.samples, 0, 10_000_000)
      );
    })
  ) {
    return false;
  }

  const segments = value.segments;
  if (!isRecord(segments) || Object.keys(segments).length > 24) {
    return false;
  }
  for (const [key, segment] of Object.entries(segments)) {
    if (!/^[a-zA-Z0-9_]{1,64}$/.test(key) || !isRecord(segment)) return false;
    if (
      !hasOnlyKeys(segment, ["frame", "top_frame_stages"]) ||
      !isDistribution(segment.frame, schema) ||
      !isStageList(segment.top_frame_stages, 12)
    ) {
      return false;
    }
  }

  return true;
}
