"use client";

import { RefObject, useSyncExternalStore } from "react";
import Image from "next/image";

const emptySubscribe = () => () => {};

interface HistoryAndTechnologyProps {
  containerRef?: RefObject<HTMLDivElement | null>;
  videoSlotRef?: RefObject<HTMLDivElement | null>;
  globRef?: RefObject<HTMLDivElement | null>;
  cityRef?: RefObject<HTMLDivElement | null>;
  headingRef?: RefObject<HTMLDivElement | null>;
  leftTimelineRef?: RefObject<HTMLDivElement | null>;
  rightTimelineRef?: RefObject<HTMLDivElement | null>;
}

export default function HistoryAndTechnology({
  containerRef,
  videoSlotRef,
  globRef,
  cityRef,
  headingRef,
  leftTimelineRef,
  rightTimelineRef,
}: HistoryAndTechnologyProps) {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <div
      ref={containerRef}
      id="history"
      className="relative flex min-h-full sm:min-h-[138vh] w-full flex-col justify-between overflow-hidden bg-[#f5f1ec] text-[#1f1f1f]"
    >
      {/* Right-Side Globe Background */}
      <div
        ref={globRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[-26%] sm:right-[-22%] lg:right-[-18%] top-[14%] sm:top-[2%] z-0 w-[130%] sm:w-[118%] lg:w-[105%] max-w-[1760px] select-none will-change-transform"
      >
        <Image
          src="/history-technology/asia-pacific-globe.webp"
          alt=""
          width={1760}
          height={1560}
          sizes="100vw"
          decoding="async"
          priority
          className="h-auto w-full scale-110 object-contain object-right-top opacity-45"
        />
      </div>

      {/* Bottom Tokyo Skyline Cutout (above globe on all viewports) */}
      <div
        ref={cityRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 sm:-bottom-[8%] z-30 select-none will-change-transform"
      >
        {/* Mobile city image (wider for horizontal drift) */}
        <Image
          src="/history-technology/tokyo_mob.png"
          alt=""
          width={1200}
          height={600}
          sizes="140vw"
          decoding="async"
          priority
          className="block sm:hidden h-auto w-[140%] max-w-none object-contain object-bottom"
        />
        {/* Desktop city image (untouched) */}
        <Image
          src="/history-technology/tokio.png"
          alt=""
          width={1920}
          height={820}
          sizes="100vw"
          decoding="async"
          priority
          className="hidden sm:block h-auto w-full object-contain object-bottom"
        />
      </div>

      {/* Upper Viewport (100vh): Large Title + 1997 — [Video] — Current Year */}
      <div className="relative z-20 flex h-full sm:h-screen w-full flex-col">
        {/* Top-Left Editorial Copy */}
        <div className="mx-auto w-full max-w-360 px-6 pt-8 sm:px-10 sm:pt-12 lg:px-14">
          <div ref={headingRef} className="max-w-110">
            <h2 className="text-[42px] uppercase sm:text-[54px] lg:text-[64px] font-normal leading-[1.04] tracking-tight text-[#222222]">
              History &amp;
              <br />
              Technology
            </h2>
            <p className="mt-5 text-[13.5px] sm:text-[15px] font-medium leading-[1.6] text-[#4a4a4a]">
              Born from Japanese textile research and material innovation,
              FREEZETECH represents a new approach to performance apparel. By
              combining advanced cooling technology with specialised fabric
              engineering, the brand aims to make everyday wear, sports and
              demanding work environments more comfortable.
            </p>
          </div>
        </div>

        {/* Center Timeline Row: 1997 — [Video Slot] — Current Year */}
        <div className="mx-auto flex w-full max-w-360 flex-1 items-start pt-6 justify-center px-3 sm:items-center sm:pt-0 sm:pb-4 sm:px-10 lg:px-14">
          <div className="flex w-full items-center justify-center gap-2 sm:gap-5">
            {/* Left Year + Stretching Red Line */}
            <div
              ref={leftTimelineRef}
              className="flex min-w-0 flex-1 items-center gap-2 sm:gap-5"
            >
              <span className="shrink-0 text-[24px] font-medium sm:text-[84px] lg:text-[118px] xl:text-[134px] leading-none tracking-[-0.03em] text-[#d9261c]">
                1997
              </span>
              <span
                aria-hidden="true"
                data-timeline-line
                className="h-0.5 sm:h-0.75 flex-1 origin-right bg-[#d9261c]"
              />
            </div>

            {/* Target Slot for Shrunken Hero Video */}
            <div
              ref={videoSlotRef}
              className="h-47.5 w-36.25 shrink-0 sm:h-85 sm:w-67.5 lg:h-105 lg:w-82.5"
            />

            {/* Right Stretching Red Line + Auto-Updated Current Year */}
            <div
              ref={rightTimelineRef}
              className="flex min-w-0 flex-1 items-center gap-2 sm:gap-5"
            >
              <span
                aria-hidden="true"
                data-timeline-line
                className="h-0.5 sm:h-0.75 flex-1 origin-left bg-[#d9261c]"
              />
              <span className="shrink-0 text-[24px] sm:text-[84px] lg:text-[118px] xl:text-[134px] font-medium leading-none tracking-[-0.03em] text-[#d9261c]">
                {currentYear}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Spacer (desktop only) so Full City Skyline Reveals Higher on Scroll */}
      <div className="hidden sm:block h-[38vh] w-full shrink-0" aria-hidden="true" />
    </div>
  );
}
