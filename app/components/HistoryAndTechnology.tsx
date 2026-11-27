"use client";

import { RefObject } from "react";
import Image from "next/image";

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
  return (
    <div
      ref={containerRef}
      id="history"
      className="relative flex min-h-[138vh] w-full flex-col justify-between overflow-hidden bg-[#f5f1ec] text-[#1f1f1f]"
    >
      {/* Right-Side Globe Background */}
      <div
        ref={globRef}
        aria-hidden="true"
        className="pointer-events-none absolute -right-[26%] sm:-right-[22%] lg:-right-[18%] top-[2%] z-0 w-[130%] sm:w-[118%] lg:w-[105%] max-w-[1760px] select-none will-change-transform"
      >
        <Image
          src="/History&technology/Paper-Cut Asia-Pacific Globe.png"
          alt=""
          width={1760}
          height={1560}
          unoptimized
          className="h-auto w-full scale-110 object-contain object-right-top opacity-45"
        />
      </div>

      {/* Bottom Tokyo Skyline Cutout (full width, uncropped, revealed on scroll) */}
      <div
        ref={cityRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-[8%] z-30 select-none will-change-transform"
      >
        <Image
          src="/History&technology/Tokio_city.webp"
          alt=""
          width={1920}
          height={820}
          unoptimized
          priority
          className="h-auto w-full object-contain object-bottom"
        />
      </div>

      {/* Upper Viewport (100vh): Large Title + 2012 — [Video] — 2026 */}
      <div className="relative z-20 flex h-screen w-full flex-col">
        {/* Top-Left Editorial Copy */}
        <div className="mx-auto w-full max-w-[1440px] px-6 pt-8 sm:px-10 sm:pt-12 lg:px-14">
          <div ref={headingRef} className="max-w-[440px] will-change-transform">
            <h2 className="text-[42px] sm:text-[54px] lg:text-[64px] font-medium leading-[1.04] tracking-tight text-[#222222]">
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

        {/* Center Timeline Row: 2012 — [Video Slot] — 2026 */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 items-center justify-center px-6 pb-4 sm:px-10 lg:px-14">
          <div className="flex w-full items-center justify-center gap-3 sm:gap-5">
            {/* Left Year + Stretching Red Line */}
            <div
              ref={leftTimelineRef}
              className="flex flex-1 items-center gap-3 sm:gap-5 will-change-transform"
            >
              <span className="shrink-0 text-[48px] font-medium sm:text-[84px] lg:text-[118px] xl:text-[134px]  leading-none tracking-[-0.03em] text-[#d9261c]">
                2025
              </span>
              <span
                aria-hidden="true"
                data-timeline-line
                className="h-[3px] flex-1 origin-right bg-[#d9261c] will-change-transform"
              />
            </div>

            {/* Target Slot for Shrunken Hero Video */}
            <div
              ref={videoSlotRef}
              className="h-[260px] w-[200px] shrink-0 sm:h-[340px] sm:w-[270px] lg:h-[420px] lg:w-[330px]"
            />

            {/* Right Stretching Red Line + Year */}
            <div
              ref={rightTimelineRef}
              className="flex flex-1 items-center gap-3 sm:gap-5 will-change-transform"
            >
              <span
                aria-hidden="true"
                data-timeline-line
                className="h-[3px] flex-1 origin-left bg-[#d9261c] will-change-transform"
              />
              <span className="shrink-0 text-[48px] sm:text-[84px] lg:text-[118px] xl:text-[134px] font-medium leading-none tracking-[-0.03em] text-[#d9261c]">
                2026
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Spacer so Full City Skyline Reveals Higher on Scroll */}
      <div className="h-[38vh] w-full shrink-0" aria-hidden="true" />
    </div>
  );
}
