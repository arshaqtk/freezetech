"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getMobileScroller } from "../../lib/mobileScroll";

gsap.registerPlugin(ScrollTrigger);

const TECH_FEATURES = [
  {
    title: "MOISTURE ACTIVATED",
    description:
      "Perspiration interacts with the cooling compounds present in the textile, initiating the cooling process.",
    accent: "cool",
  },
  {
    title: "AIRFLOW ENHANCED",
    description:
      "As you move, airflow helps amplify the cooling experience, making the technology particularly useful during physical activity.",
    accent: "warm",
  },
  {
    title: "ENDOTHERMIC COOLING",
    description:
      "The reaction absorbs heat from the skin, helping create a noticeable cooling sensation.",
    accent: "cool",
  },
] as const;

export default function Technology() {
  const cardsGroupRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const group = cardsGroupRef.current;
    if (!group) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(
        (el): el is HTMLDivElement => el !== null
      );
      if (cards.length === 0) return;

      gsap.set(cards, { opacity: 0, y: 28, scale: 0.94, force3D: true });

      gsap.to(cards, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.55,
        stagger: 0.18,
        ease: "back.out(1.4)",
        force3D: true,
        scrollTrigger: {
          trigger: group,
          scroller: getMobileScroller(),
          start: "top 82%",
          once: true,
        },
      });
    }, cardsGroupRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="technology-showcase"
      className="relative flex w-full flex-col overflow-hidden bg-[#04070d] text-white"
    >
      {/* Top Solid Black Header Band */}
      <div className="relative z-20 w-full bg-[#04070d] pt-16 pb-10 sm:pt-20 sm:pb-12">
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-normal leading-[1.08] tracking-tight text-white">
                Technology
              </h2>
              <p className="mt-2.5 text-[11px] sm:text-xs font-normal uppercase tracking-[0.18em] text-zinc-300">
                COOLING THAT WORKS WITH YOUR BODY
              </p>
            </div>

            <p className="max-w-[430px] text-[12px] sm:text-[13px] leading-[1.65] text-zinc-300 lg:text-right">
              The textile technology offers a combination of functional benefits,
              designed to support comfort and performance. How Moisture-Wicking
              Actually Works | The Science, Simply Explained.
            </p>
          </div>
        </div>
      </div>

      {/* Middle Video Stage + Left-Side Feature Cards */}
      <div className="relative flex min-h-[460px] sm:min-h-[640px] lg:min-h-[700px] w-full items-end overflow-hidden">
        {/* Looping Background Video */}
        <video
          suppressHydrationWarning
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          src="/videos/running.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />

        {/* Soft Top & Bottom Edge Blends into the Black Bands */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#04070d] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#04070d] to-transparent"
        />

        {/* Left-Side Feature Cards */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-16 pb-5 sm:px-10 sm:pt-32 sm:pb-10 lg:px-14">
          <div ref={cardsGroupRef} className="w-full space-y-2 sm:space-y-3.5">
            {TECH_FEATURES.map((item, idx) => {
              const widthClass =
                idx === 0
                  ? "max-w-[290px] sm:max-w-[460px]"
                  : idx === 1
                    ? "max-w-[270px] sm:max-w-[415px]"
                    : "max-w-[250px] sm:max-w-[370px]";
              return (
                <div
                  key={item.title}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`will-change-transform w-full ${widthClass} border border-white/20 bg-[#0b1824]/40 px-3.5 py-2.5 sm:px-5 sm:py-4 backdrop-blur-md transition-colors duration-200 hover:border-[#b91c1c] hover:bg-[#b91c1c]/20`}
                >
                  <h3 className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.1em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 sm:mt-1.5 text-[10.5px] sm:text-[12.5px] leading-[1.4] sm:leading-[1.55] text-zinc-200">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Solid Black Bar Band */}
      <div className="relative z-20 w-full bg-[#04070d] py-10 sm:py-12">
        <div className="mx-auto w-full max-w-360 px-6 sm:px-10 lg:px-14">
          <div className="relative flex flex-col items-center justify-end gap-5 sm:flex-row">
            {/* Centered Thermal Bar */}
            <div
              aria-hidden="true"
              className="flex h-8 w-[360px] items-center justify-center overflow-hidden sm:absolute sm:left-1/2 sm:-translate-x-1/2"
            >
              <Image
                src="/freezetech_white_logo.webp"
                alt=""
                width={300}
                height={2500}
                unoptimized
                className="h-[340px] w-auto -rotate-90 object-contain -translate-x-5"
              />
            </div>

            {/* Right CTA Button */}
            <Link
              href="#technology"
              className="group inline-flex items-center gap-3 border border-white/15 border-l-2 border-l-[#dc2626] bg-[#0b0f17] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white/30 hover:bg-[#121824]"
            >
              <span>DISCOVER THE TECHNOLOGY</span>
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
    </section>
  );
}
