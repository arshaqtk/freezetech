"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/* ----------------------------- Settings ----------------------------- */

const SHOW_ONCE_PER_SESSION = false; // true = returning visitors skip it
const SESSION_KEY = "freezetech:loaded";
const MIN_DURATION = 3.5; // seconds the loader always stays on screen
const MAX_WAIT = 12000; // ms, safety net so slow networks never hang
const VIDEO_SETTLE_MS = 3000; // after "canplay", stop waiting for more buffer
const TEMP_START = 24; // °C shown at 0%
const TEMP_END = -18; // °C shown at 100%
const WARM = "#e8542a";
const COLD = "#8cc4f2";

// Small text under the loader. Shown from `at` (% progress) until the next.
const MESSAGES = [
  { at: 0, text: "Japanese textile innovation" },
  { at: 20, text: "Moisture-activated cooling" },
  { at: 50, text: "Endothermic heat absorption" },
  { at: 80, text: "Up to 8.3°C cooling difference" },
  { at: 99.5, text: "Beat the heat. Keep your edge." },
];

// Logo bar geometry (viewBox 300 x 12): rounded hot end on the left,
// slanted cold end on the right, same proportions as the logo mark.
const BAR_W = 300;
const BAR_H = 12;
const BAR_SHAPE = "M6 0H300L295 12H6A6 6 0 0 1 6 0Z";

// Gradient sampled from freezetech_white_logo.webp (hot to cold)
const BAR_STOPS: [string, string][] = [
  ["0", "#c0231a"],
  ["0.05", "#bd2f19"],
  ["0.1", "#c3431f"],
  ["0.2", "#d05f2f"],
  ["0.3", "#db9362"],
  ["0.4", "#e9c5a5"],
  ["0.45", "#e9decf"],
  ["0.5", "#edf5f9"],
  ["0.55", "#deebf9"],
  ["0.65", "#b8d6f1"],
  ["0.75", "#92c0e9"],
  ["0.85", "#71a6db"],
  ["1", "#417fc3"],
];

const formatTemp = (t: number) => {
  const n = Math.round(t);
  return `${n < 0 ? "\u2212" : ""}${Math.abs(n)}°C`;
};

/* ----------------------------- Component ---------------------------- */

export default function LoadingScreen() {
  const [done, setDone] = useState(false);

  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const edgeRef = useRef<HTMLSpanElement>(null);
  const barRectRef = useRef<SVGRectElement>(null);
  const glowRectRef = useRef<SVGRectElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const tempRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const warmGlowRef = useRef<HTMLDivElement>(null);
  const coldGlowRef = useRef<HTMLDivElement>(null);
  const meterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const content = contentRef.current;
    const fill = fillRef.current;
    const edge = edgeRef.current;
    const barRect = barRectRef.current;
    const glowRect = glowRectRef.current;
    const percentEl = percentRef.current;
    const tempEl = tempRef.current;
    const statusEl = statusRef.current;
    const warmGlow = warmGlowRef.current;
    const coldGlow = coldGlowRef.current;
    const meter = meterRef.current;

    if (
      !overlay ||
      !content ||
      !fill ||
      !edge ||
      !barRect ||
      !glowRect ||
      !percentEl ||
      !tempEl ||
      !statusEl ||
      !warmGlow ||
      !coldGlow ||
      !meter
    )
      return;

    // Skip for reduced motion (videos play normally), or if already shown
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let seenThisSession = false;
    if (SHOW_ONCE_PER_SESSION) {
      try {
        seenThisSession = sessionStorage.getItem(SESSION_KEY) === "1";
      } catch {
        /* storage blocked: show the loader */
      }
    }

    if (prefersReducedMotion || seenThisSession) {
      const id = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(id);
    }

    // Lock scroll on both html and body
    const html = document.documentElement;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    const unlock = () => {
      html.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };

    /* ---- Hold every video: buffer it now, play it when the screen leaves ---- */
    const videos = Array.from(document.querySelectorAll("video"));
    videos.forEach((v) => {
      v.autoplay = false;
      v.removeAttribute("autoplay");
      v.pause();
      try {
        v.currentTime = 0;
      } catch {
        /* not seekable yet */
      }
      v.preload = "auto";
      if (v.readyState < 3) v.load();
    });

    let videosPlayed = false;
    const playVideos = () => {
      if (videosPlayed) return;
      videosPlayed = true;
      videos.forEach((v) => {
        const result = v.play();
        if (result && typeof result.catch === "function") {
          result.catch(() => {
            /* autoplay blocked: browser needs the video muted */
          });
        }
      });
    };

    /* ---- Progress state ---- */
    // Shown progress = min(time-paced value, real-loading cap)
    const timeObj = { value: 0 };
    const capObj = { value: 12 };
    const progress = { value: 0 };

    let total = 0;
    let completed = 0;
    let minTimeDone = false;
    let finished = false;
    let alive = true;
    let msgIdx = 0;
    const cleanups: (() => void)[] = [];

    const render = () => {
      const p = progress.value;
      const ratio = p / 100;

      fill.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
      edge.style.left = `${p}%`;
      edge.style.opacity = p > 0.5 && p < 99.5 ? "1" : "0";

      const barWidth = String(ratio * BAR_W);
      barRect.setAttribute("width", barWidth);
      glowRect.setAttribute("width", barWidth);

      percentEl.textContent = `${Math.round(p)}%`;
      tempEl.textContent = formatTemp(
        TEMP_START + (TEMP_END - TEMP_START) * ratio
      );
      tempEl.style.color = gsap.utils.interpolate(WARM, COLD, ratio);

      warmGlow.style.opacity = String(1 - ratio);
      coldGlow.style.opacity = String(0.25 + 0.75 * ratio);

      meter.setAttribute("aria-valuenow", String(Math.round(p)));

      // Small status text under the loader
      let idx = 0;
      for (let i = 0; i < MESSAGES.length; i++) {
        if (p >= MESSAGES[i].at) idx = i;
      }
      if (idx !== msgIdx) {
        msgIdx = idx;
        statusEl.textContent = MESSAGES[idx].text;
        gsap.fromTo(
          statusEl,
          { opacity: 0, y: 4 },
          { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
        );
      }
    };

    const sync = () => {
      progress.value = Math.min(timeObj.value, capObj.value);
      render();
    };

    const ctx = gsap.context(() => {
      render();

      const finish = () => {
        if (finished) return;
        finished = true;
        gsap.killTweensOf([timeObj, capObj, progress]);

        gsap
          .timeline({
            onComplete: () => {
              if (SHOW_ONCE_PER_SESSION) {
                try {
                  sessionStorage.setItem(SESSION_KEY, "1");
                } catch {
                  /* ignore */
                }
              }
              unlock();
              setDone(true);
            },
          })
          // Finish the bar and show "Ready"
          .to(progress, {
            value: 100,
            duration: progress.value >= 99.5 ? 0.01 : 0.5,
            ease: "power2.inOut",
            onUpdate: render,
          })
          // Short hold so "Ready" can be read
          .to({}, { duration: 0.5 })
          .to(content, {
            opacity: 0,
            y: -10,
            duration: 0.35,
            ease: "power2.in",
          })
          // Screen leaves; the (already buffered) videos start playing
          .to(
            overlay,
            {
              yPercent: -100,
              duration: 0.9,
              ease: "power4.inOut",
              onStart: playVideos,
            },
            "-=0.05"
          );
      };

      const tryFinish = () => {
        if (finished || !minTimeDone || completed < total) return;
        finish();
      };

      // Real loading moves the cap: up to 92% while anything is pending
      const bump = () => {
        if (finished) return;
        completed += 1;
        const target = completed >= total ? 100 : 12 + (completed / total) * 80;
        gsap.to(capObj, {
          value: target,
          duration: 0.6,
          ease: "power2.out",
          overwrite: true,
          onUpdate: sync,
          onComplete: tryFinish,
        });
      };

      // Resource: fonts (only if still loading)
      if (document.fonts && document.fonts.status !== "loaded") {
        total += 1;
        document.fonts.ready.then(() => alive && bump());
      }

      // Resource: window load
      if (document.readyState !== "complete") {
        total += 1;
        const onLoad = () => alive && bump();
        window.addEventListener("load", onLoad, { once: true });
        cleanups.push(() => window.removeEventListener("load", onLoad));
      }

      // Resources: every video, buffered enough to play through
      videos.forEach((video) => {
        if (video.readyState >= 4) return;
        total += 1;
        let counted = false;
        let settleTimer: number | undefined;

        const count = () => {
          if (counted || !alive) return;
          counted = true;
          window.clearTimeout(settleTimer);
          bump();
        };
        // Don't wait for the whole file on slow connections
        const onCanPlay = () => {
          settleTimer = window.setTimeout(count, VIDEO_SETTLE_MS);
        };

        video.addEventListener("canplaythrough", count, { once: true });
        video.addEventListener("canplay", onCanPlay, { once: true });
        video.addEventListener("error", count, { once: true });
        cleanups.push(() => {
          window.clearTimeout(settleTimer);
          video.removeEventListener("canplaythrough", count);
          video.removeEventListener("canplay", onCanPlay);
          video.removeEventListener("error", count);
        });
        if (video.readyState >= 3) onCanPlay();
      });

      // Nothing to wait for: only the timer paces the bar
      if (total === 0) capObj.value = 100;

      // Time-paced progress: the loader always takes at least MIN_DURATION
      gsap.to(timeObj, {
        value: 100,
        duration: MIN_DURATION,
        ease: "power1.inOut",
        onUpdate: sync,
        onComplete: () => {
          minTimeDone = true;
          tryFinish();
        },
      });

      // Safety fallback
      const safetyTimer = window.setTimeout(() => {
        if (!alive) return;
        minTimeDone = true;
        completed = total;
        finish();
      }, MAX_WAIT);
      cleanups.push(() => window.clearTimeout(safetyTimer));
    }, overlayRef);

    return () => {
      alive = false;
      cleanups.forEach((fn) => fn());
      ctx.revert();
      // Never leave a video paused if the loader goes away early
      if (!videosPlayed) playVideos();
      unlock();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#04070d] px-6 select-none will-change-transform"
    >
      {/* Ambient glow: shifts from warm to cold as loading advances */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          ref={warmGlowRef}
          className="absolute left-1/2 top-1/2 h-[300px] w-[340px] -translate-x-[85%] -translate-y-1/2 rounded-full bg-[#ff4d1c]/20 blur-[110px]"
        />
        <div
          ref={coldGlowRef}
          className="absolute left-1/2 top-1/2 h-[320px] w-[380px] -translate-x-[15%] -translate-y-1/2 rounded-full bg-[#3898ff]/25 opacity-25 blur-[110px]"
        />
      </div>

      {/* Frost line along the bottom edge, travels with the overlay on exit */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#7cc2ff]/60 to-transparent"
      />

      <div
        ref={contentRef}
        className="relative z-10 flex w-fit flex-col items-stretch"
      >
        {/* Wordmark: dim base, bright fill revealed left to right */}
        <div className="relative text-[30px] sm:text-[44px] font-bold uppercase tracking-[0.08em] leading-none whitespace-nowrap">
          <span className="text-white/15">
            FREEZETECH
            <sup className="ml-0.5 text-[11px] font-semibold tracking-normal">
              ™
            </sup>
          </span>

          <span
            ref={fillRef}
            aria-hidden="true"
            className="absolute inset-0 text-white [clip-path:inset(0_100%_0_0)]"
          >
            FREEZETECH
            <sup className="ml-0.5 text-[11px] font-semibold tracking-normal text-zinc-300">
              ™
            </sup>
          </span>

          {/* Leading edge of the fill */}
          <span
            ref={edgeRef}
            aria-hidden="true"
            className="absolute -top-2 -bottom-2 left-0 w-px bg-gradient-to-b from-transparent via-[#7cc2ff] to-transparent opacity-0 shadow-[0_0_12px_2px_rgba(124,194,255,0.55)]"
          />
        </div>

        {/* The logo mark as the loader: hot end fills first, cold end last */}
        <div
          ref={meterRef}
          role="progressbar"
          aria-label="Loading FREEZETECH"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
          className="relative mt-5 w-full"
        >
          <svg
            viewBox={`0 0 ${BAR_W} ${BAR_H}`}
            className="block h-auto w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="ft-grad"
                gradientUnits="userSpaceOnUse"
                x1="0"
                y1="0"
                x2={BAR_W}
                y2="0"
              >
                {BAR_STOPS.map(([offset, color]) => (
                  <stop key={offset} offset={offset} stopColor={color} />
                ))}
              </linearGradient>
              <clipPath id="ft-shape">
                <path d={BAR_SHAPE} />
              </clipPath>
              <filter
                id="ft-blur"
                x="-20%"
                y="-200%"
                width="140%"
                height="500%"
              >
                <feGaussianBlur stdDeviation="6" />
              </filter>
            </defs>

            {/* Soft glow that follows the fill */}
            <g filter="url(#ft-blur)" opacity="0.45">
              <rect
                ref={glowRectRef}
                x="0"
                y="0"
                width="0"
                height={BAR_H}
                fill="url(#ft-grad)"
              />
            </g>

            {/* Empty logo shape */}
            <path d={BAR_SHAPE} fill="rgba(255,255,255,0.08)" />

            {/* Filled logo shape */}
            <g clipPath="url(#ft-shape)">
              <rect
                ref={barRectRef}
                x="0"
                y="0"
                width="0"
                height={BAR_H}
                fill="url(#ft-grad)"
              />
            </g>
          </svg>
        </div>

        {/* Readouts */}
        <div className="mt-3 flex items-baseline justify-between font-mono text-[11px] tabular-nums text-zinc-400">
          <span ref={percentRef}>0%</span>
          <span
            ref={tempRef}
            className="min-w-[5ch] text-right"
            style={{ color: WARM }}
          >
            {formatTemp(TEMP_START)}
          </span>
        </div>

        {/* Small status text */}
        <p
          ref={statusRef}
          aria-live="polite"
          className="mt-5 text-center text-[12px] leading-none text-zinc-500 whitespace-nowrap"
        >
          {MESSAGES[0].text}
        </p>
      </div>
    </div>
  );
}