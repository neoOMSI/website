import { useEffect, useRef, useState } from "preact/hooks";
import wordmarkDark from "@neoomsi/brand/assets/logos/wordmark-gradient-dark.svg?url";
import wordmarkLight from "@neoomsi/brand/assets/logos/wordmark-gradient-light.svg?url";
import type { Build } from "@neoomsi/brand";
import { Icon } from "../Icon";
import { PlatformIcon } from "../PlatformIcon";
import { docPath, url } from "../../lib/routes";
import { detectVisitorDesktopFamily } from "../../lib/platform";
import { isAbortError } from "../../lib/http";
import {
  branchLabel,
  latestAtlasRelease,
  type AtlasRelease,
} from "../../lib/atlas";
import { formatDate } from "../../lib/format";
import { mountRoad } from "../../gl/road";
import type { Shader } from "../../gl/shader";

const ROAD_INTRO_MS = 3200;
const ROAD_INTRO_DISTANCE = 5.4;
const ROAD_SCROLL_DISTANCE = 0.02;
const ROAD_PATTERN_DISTANCE = 9;

const roadOffset = (scrollY: number) =>
  (ROAD_INTRO_DISTANCE + scrollY * ROAD_SCROLL_DISTANCE) %
  ROAD_PATTERN_DISTANCE;

const introTravelDistance = (offset: number) =>
  offset < ROAD_PATTERN_DISTANCE / 2
    ? offset + ROAD_PATTERN_DISTANCE
    : offset;

export function RoadHero() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const road = useRef<Shader | null>(null);
  const introProgress = useRef(0);
  const introOffset = useRef(0);
  const introComplete = useRef(false);

  const [motionAllowed, setMotionAllowed] = useState(false);
  const [build, setBuild] = useState<Build | undefined>(undefined);
  const [release, setRelease] = useState<AtlasRelease | undefined>(undefined);

  useEffect(() => {
    setBuild(detectVisitorDesktopFamily());

    const controller = new AbortController();
    latestAtlasRelease({ signal: controller.signal })
      .then((latest) => {
        if (!controller.signal.aborted) {
          setRelease(latest ?? undefined);
        }
      })
      .catch((err: unknown) => {
        if (isAbortError(err)) return;
      });
    return () => {
      controller.abort();
    };
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!canvas.current) return;
    const shader = mountRoad(canvas.current);
    road.current = shader;
    return () => {
      shader.destroy();
      if (road.current === shader) road.current = null;
    };
  }, []);

  useEffect(() => {
    if (!road.current) return;
    if (!motionAllowed) {
      road.current.setFrameTime(ROAD_INTRO_DISTANCE);
      return;
    }
    if (introComplete.current) return;

    const startProgress = introProgress.current;
    const startOffset = introOffset.current;
    const start = performance.now() - startProgress * ROAD_INTRO_MS;
    let frame = 0;

    const animate = (now: number) => {
      const progress = Math.min((now - start) / ROAD_INTRO_MS, 1);
      introProgress.current = progress;
      const localProgress =
        (progress - startProgress) / Math.max(1 - startProgress, 0.001);
      const easeOut = 1 - (1 - localProgress) ** 5;
      const target = introTravelDistance(roadOffset(window.scrollY));
      introOffset.current = startOffset + (target - startOffset) * easeOut;
      road.current?.setFrameTime(introOffset.current);
      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        introComplete.current = true;
        introOffset.current = roadOffset(window.scrollY);
        road.current?.setFrameTime(introOffset.current);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [motionAllowed]);

  useEffect(() => {
    const scrollRoad = () => {
      if (!motionAllowed || !introComplete.current) return;
      road.current?.setFrameTime(roadOffset(window.scrollY));
    };
    window.addEventListener("scroll", scrollRoad, { passive: true });
    scrollRoad();
    return () => window.removeEventListener("scroll", scrollRoad);
  }, [motionAllowed]);

  const channelText = release
    ? release.branch === "rc"
      ? "Release candidate"
      : `${branchLabel(release.branch) ?? "Early development"} release`
    : null;

  return (
    <section className="relative flex min-h-[min(100svh,58rem)] flex-col justify-center overflow-x-clip bg-page pt-28 pb-[min(32svh,18rem)] sm:pt-32">
      <canvas
        ref={canvas}
        className="road-canvas absolute top-0 left-0"
        aria-hidden="true"
      />

      <div className="wrap relative z-10">
        <div className="hero-enter">
          <div className="w-[8.75rem] sm:w-[10.5rem]">
            <img
              className="logo-dark h-auto w-full"
              src={wordmarkDark}
              alt="neoOMSI"
            />
            <img
              className="logo-light h-auto w-full"
              src={wordmarkLight}
              alt="neoOMSI"
            />
          </div>
          <h1 className="display mt-5 text-heading">
            OMSI&nbsp;2, rebuilt for
            <br />
            <span className="brand-accent sm:whitespace-nowrap">64-bit systems.</span>
          </h1>
        </div>

        <p className="hero-enter hero-enter-2 mt-6 max-w-[36rem] text-[19px] leading-relaxed text-muted sm:text-[20px]">
          Run your existing OMSI&nbsp;2 maps, buses, scripts, and mods natively
          on Windows, macOS, and Linux without the 4&nbsp;GB memory limit.
        </p>

        <div className="hero-enter hero-enter-3 mt-8 flex flex-wrap items-center gap-3">
          <a className="btn gap-2" href={url("/download/")}>
            <PlatformIcon build={build?.key} size={19} />
            {build ? `Get the installer for ${build.family}` : "Get the installer"}
          </a>
          <a className="btn-quiet gap-2" href={docPath("USER_GUIDE")}>
            <Icon name="description" size={18} />
            Documentation
          </a>
        </div>

        <p className="hero-enter hero-enter-4 mt-5 text-[15px] text-muted tabular-nums">
          {release ? (
            <>
              Build {release.version} · {formatDate(release.timestamp)} ·{" "}
              <a href={url("/releases/")} className="link">
                {channelText}
              </a>
            </>
          ) : (
            "64-bit desktop installers."
          )}
        </p>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] bg-linear-to-b from-transparent to-page"
        aria-hidden="true"
      />
    </section>
  );
}

export default RoadHero;
