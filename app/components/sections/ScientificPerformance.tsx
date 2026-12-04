"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);
// Stops iOS address-bar show/hide from re-calculating the trigger mid-scroll
ScrollTrigger.config({ ignoreMobileResize: true });

interface PerformanceSlide {
  id: string;
  image: string;
  mobileImage: string;
  title: string;
  tag: string;
  description: string;
  stats?: {
    icon: "droplet" | "snowflake" | "globe";
    value: string;
    label: string;
  }[];
}

const SLIDES: PerformanceSlide[] = [
  {
    id: "japan-technology",
    image: "/scientific_performance/p1.webp",
    mobileImage: "/scientific_performance/p1-mob.jpg",
    title: "JAPAN TECHNOLOGY",
    tag: "TECHNOLOGY HERITAGE",
    description:
      "Japanese-developed textile innovation, thoughtfully engineered to deliver advanced cooling performance and lasting everyday comfort.",
    stats: [
      {
        icon: "droplet",
        value: "8.3°C cooler",
        label: "Cooling difference (15°F)",
      },
      {
        icon: "snowflake",
        value: "UPF 35–50+",
        label: "UV Protection (Black 50+ · White 35)",
      },
      { icon: "globe", value: "50+", label: "Wash cycles tested" },
    ],
  },
  {
    id: "moisture-activated-heritage",
    image: "/scientific_performance/performance.webp",
    mobileImage: "/scientific_performance/performance_mob.webp",
    title: "MOISTURE ACTIVATED",
    tag: "TECHNOLOGY HERITAGE",
    description:
      "Japanese-developed textile innovation, thoughtfully engineered to deliver advanced cooling performance and lasting everyday comfort.",
  },
  {
    id: "moisture-activated-cooling",
    image: "/scientific_performance/High-Speed-Cyclist-in-Motion.webp",
    mobileImage: "/scientific_performance/Rectangle.webp",
    title: "MOISTURE ACTIVATED",
    tag: "TECHNOLOGY HERITAGE",
    description:
      "Perspiration interacts with the cooling compounds present in the textile, initiating the cooling process. This helps create a refreshing sensation as you move.",
  },
  {
    id: "airflow-enhanced",
    image: "/scientific_performance/p4.webp",
    mobileImage: "/scientific_performance/p4-mob.jpg",
    title: "AIRFLOW ENHANCED",
    tag: "TECHNOLOGY HERITAGE",
    description:
      "As you move, airflow helps amplify the cooling experience, making the technology particularly useful during physical activity.",
  },
];

function StatIcon({ type }: { type: "droplet" | "snowflake" | "globe" }) {
  if (type === "droplet") {
    return (
      <svg
        className="h-4 w-4 text-sky-300"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2.5C12 2.5 6 9.2 6 14a6 6 0 0 0 12 0c0-4.8-6-11.5-6-11.5z" />
      </svg>
    );
  }
  if (type === "snowflake") {
    return (
      <svg
        className="h-4 w-4 text-sky-200"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      >
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
      </svg>
    );
  }
  return (
    <svg
      className="h-4 w-4 text-sky-200"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 0 0 0 18M12 3a13 13 0 0 1 0 18" />
    </svg>
  );
}

export default function ScientificPerformance() {
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const wrapper = trackWrapperRef.current;
    if (!wrapper) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    // Pre-decode every slide image so nothing hitches when a card slides in
    SLIDES.forEach((s) => {
      const img = new window.Image();
      img.src = s.image;
      img.decode?.().catch(() => {});
    });

    // --- Smooth wheel scrolling (Lenis) wired into ScrollTrigger ---
    // If you already run Lenis globally, delete this block and the cleanup
    // lines for it, and wire your global instance to ScrollTrigger instead.
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(
        (el): el is HTMLDivElement => el !== null
      );
      if (cards.length < 2) return;

      const dims = cards.map((c) => c.querySelector<HTMLElement>("[data-dim]"));
      const panels = cards.map((c) =>
        c.querySelector<HTMLElement>("[data-panel]")
      );

      // Card 0 stays put; the rest wait below the viewport on GPU layers
      gsap.set(cards, { force3D: true });
      gsap.set(cards.slice(1), { yPercent: 100 });
      gsap.set(panels.slice(1), { y: 40, autoAlpha: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: wrapper,
          start: "top 24px",
          end: "bottom bottom",
          scrub: 1,
          refreshPriority: -1,
          invalidateOnRefresh: true,
        },
      });

      cards.slice(1).forEach((card, i) => {
        const label = `step${i}`;
        tl.addLabel(label)
          // incoming card slides up
          .to(card, { yPercent: 0, duration: 1 }, label)
          // outgoing card scales back slightly
          .to(cards[i], { scale: 0.95, duration: 1 }, label)
          // dim overlay instead of animating opacity on the whole card
          .to(dims[i], { opacity: 0.55, duration: 1 }, label)
          // text arrives once the card has mostly landed
          .to(
            panels[i + 1],
            { y: 0, autoAlpha: 1, duration: 0.5, ease: "power2.out" },
            `${label}+=0.5`
          );
      });
    }, trackWrapperRef);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="technology"
      className="relative w-full overflow-x-clip bg-[#f5f1ec] text-[#1c1c1c] pt-14 pb-12"
    >
      {/* Top-Right Globe Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-0 w-[72%] max-w-[920px] select-none"
      >
        <Image
          src="/scientific_performance/glob.webp"
          alt=""
          width={920}
          height={820}
          unoptimized
          className="h-auto w-full object-contain object-right-top opacity-45"
        />
      </div>

      {/* Top Header Row */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 pb-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <h2 className="text-4xl sm:text-5xl uppercase font-normal leading-[1.08] tracking-tight text-[#1e1e1e]">
            Scientific
            <br />
            performance
          </h2>

          <div className="max-w-[460px] lg:text-right">
            <p className="text-[11px] sm:text-[12px] font-medium uppercase leading-[1.6] tracking-[0.18em] text-[#222222]">
              SCIENCE YOU CAN FEEL.
              <br />
              PERFORMANCE YOU CAN MEASURE.
            </p>
            <p className="mt-4 text-[12.5px] sm:text-[13px] leading-[1.65] text-[#555555]">
              Not all cooling fabrics work the same way. Our advanced textile
              technology is designed to draw heat away from the skin through a
              moisture-activated cooling process. Developed in Japan and tested
              for performance, the fabric brings together material science and
              practical comfort.
            </p>
          </div>
        </div>
      </div>

      {/* Sticky Stacked Cards Scroll Track (native sticky prevents pin jump) */}
      <div
        ref={trackWrapperRef}
        className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 h-[260vh] sm:h-[320vh]"
      >
        <div className="sticky top-3 h-[calc(100dvh-24px)] min-h-[520px] sm:top-6 sm:h-[calc(100svh-48px)] sm:min-h-[520px] sm:max-h-[820px] w-full overflow-hidden rounded-lg bg-[#08101a] shadow-2xl">
          {SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={{ zIndex: index + 1, contain: "layout paint" }}
              className="transform-gpu will-change-transform absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-5 sm:px-10"
            >
              {/* Slide Background Image (mobile portrait + desktop landscape) */}
              <Image
                src={slide.mobileImage}
                alt={slide.title}
                fill
                unoptimized
                sizes="100vw"
                priority={index === 0}
                loading={index === 0 ? undefined : "eager"}
                className="object-cover object-center sm:hidden"
              />
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                unoptimized
                sizes="(max-width: 1440px) 100vw, 1440px"
                priority={index === 0}
                loading={index === 0 ? undefined : "eager"}
                className="hidden object-cover object-center sm:block"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/25"
              />
              {/* Animated dim overlay (replaces opacity animation on the card) */}
              <div
                data-dim
                aria-hidden="true"
                className="absolute inset-0 bg-black opacity-0"
              />

              {/* Centered Glass-style Content Card (no backdrop blur = no per-frame re-blur) */}
              <div
                data-panel
                className="relative z-10 w-full max-w-[520px] border border-white/25 bg-[#0f2230]/70 px-4 py-5 sm:px-8 sm:py-8 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
                  <h3 className="text-[13px] sm:text-[16px] font-bold uppercase tracking-[0.06em] text-[#e11d1d]">
                    {slide.title}
                  </h3>
                  <span className="text-[8.5px] sm:text-[10px] font-normal uppercase tracking-[0.14em] text-zinc-200">
                    {slide.tag}
                  </span>
                </div>

                <div className="my-3 sm:my-3.5 h-px w-full bg-gradient-to-r from-[#e11d1d]/80 via-white/30 to-[#3898ff]/70" />

                <p className="mx-auto max-w-[400px] text-center text-[11.5px] sm:text-[13px] leading-[1.6] sm:leading-[1.65] text-zinc-100">
                  {slide.description}
                </p>
              </div>

              {/* Optional Bottom Stat Boxes (Slide 1) */}
              {slide.stats && (
                <div className="relative z-10 mt-5 sm:mt-10 grid w-full max-w-[660px] grid-cols-3 gap-2 sm:gap-3">
                  {slide.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex flex-col items-center justify-center border border-white/15 bg-black/50 px-2 py-2.5 sm:px-4 sm:py-4 text-center"
                    >
                      <StatIcon type={stat.icon} />
                      <p className="mt-1.5 sm:mt-2 text-sm sm:text-xl font-bold text-[#e11d1d]">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[9px] sm:text-[10.5px] leading-tight text-zinc-200">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Persistent Right-Side White FreezeTech Logo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-2 sm:right-10 lg:right-14 top-1/2 z-30 -translate-y-1/2"
          >
            <Image
              src="/freezetech_white_logo.webp"
              alt="FREEZETECH"
              width={44}
              height={320}
              unoptimized
              className="h-[140px] sm:h-[260px] lg:h-[300px] w-auto object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}