"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ROOT_TAGS = [
  "Japanese-developed textile innovation",
  "Xylitol & Erythritol treatment",
  "Moisture-activated cooling",
];

export default function RootedAndPartnerships() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { yPercent: 8 },
        {
          yPercent: -17,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="partnerships"
      className="relative w-full bg-[#060911]"
    >
      {/* Persistent Sticky Mount Fuji Background */}
      <div className="sticky top-0 z-0 h-dvh sm:h-screen w-full overflow-hidden">
        <div
          ref={bgRef}
          className="absolute inset-0 scale-[1.38] will-change-transform"
        >
          <Image
            src="/root/fuji.jpg.png"
            alt="Mount Fuji at dusk"
            fill
            unoptimized
            className="object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45"
        />
      </div>

      {/* Layer 1: Initial Text Content (scrolls up over the persisted Mount Fuji bg) */}
      <div className="relative z-10 -mt-[100dvh] sm:-mt-[100vh] flex min-h-dvh sm:min-h-screen w-full items-center">
        <div className="mx-auto w-full max-w-[1440px] px-6 py-24 sm:px-10 lg:px-14">
          <div className="max-w-[680px]">
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-normal uppercase leading-[1.15] tracking-tight text-white">
              ROOTED IN JAPANESE INNOVATION.
              <br />
              BUILT FOR THE HEAT.
            </h2>

            <p className="mt-4 max-w-[560px] text-[12.5px] sm:text-[13.5px] leading-[1.65] text-zinc-200">
              Born from Japanese research and textile engineering, FREEZETECH
              brings advanced cooling technology into everyday performance
              apparel — from Tokyo labs to Indian summers.
            </p>

            {/* Feature Tags */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {ROOT_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="border border-white/25 bg-black/35 px-3.5 py-2 text-[11px] text-zinc-200 backdrop-blur-xs"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* OUR STORY CTA */}
            <Link
              href="#history"
              className="group mt-8 inline-flex items-center gap-3 border border-white/15 border-l-2 border-l-[#dc2626] bg-[#10141d]/90 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white/30 hover:bg-[#181f2e]"
            >
              <span>OUR STORY</span>
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] bg-gradient-to-br from-white via-sky-200 to-sky-400 text-[#0c1626] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <svg
                  className="h-3 w-3"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4.5 11.5L11.5 4.5" />
                  <path d="M5.5 4.5H11.5V10.5" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Layer 2: Brand Film Video Section (running_2.mp4 in loop) */}
      <div className="relative z-20 h-[500px] sm:h-[600px] lg:h-[680px] w-full overflow-hidden bg-[#060911]">
        <video
          suppressHydrationWarning
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          src="/videos/running_bottom.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/30"
        />

        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center">
          <h3 className="text-3xl sm:text-4xl lg:text-[44px] font-normal uppercase leading-[1.12] tracking-[0.04em] text-white">
            FEEL THE DIFFERENCE.
            <br />
            <span className="text-[#38bdf8]">SEE THE SCIENCE.</span>
          </h3>

          <p className="mt-3.5 text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.18em] text-zinc-300">
            BRAND FILM &bull; ATHLETE &bull; SWEAT &bull; MACRO FABRIC &bull;
            COOLING &bull; PERFORMANCE
          </p>
        </div>
      </div>
    </section>
  );
}
