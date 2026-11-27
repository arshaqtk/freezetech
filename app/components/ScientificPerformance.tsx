"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PerformanceSlide {
  id: string;
  image: string;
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
    title: "JAPAN TECHNOLOGY",
    tag: "TECHNOLOGY HERITAGE",
    description:
      "Japanese-developed textile innovation, thoughtfully engineered to deliver advanced cooling performance and lasting everyday comfort.",
    stats: [
      { icon: "droplet", value: "Up to 8.3 C", label: "Cooling difference" },
      { icon: "snowflake", value: "UPF 40+", label: "uv Protection" },
      { icon: "globe", value: "50+", label: "Wash cycles tested" },
    ],
  },
  {
    id: "moisture-activated-heritage",
    image: "/scientific_performance/p2.webp",
    title: "MOISTURE ACTIVATED",
    tag: "TECHNOLOGY HERITAGE",
    description:
      "Japanese-developed textile innovation, thoughtfully engineered to deliver advanced cooling performance and lasting everyday comfort.",
  },
  {
    id: "moisture-activated-cooling",
    image: "/scientific_performance/p3.webp",
    title: "MOISTURE ACTIVATED",
    tag: "TECHNOLOGY HERITAGE",
    description:
      "Perspiration interacts with the cooling compounds present in the textile, initiating the cooling process. This helps create a refreshing sensation as you move.",
  },
  {
    id: "airflow-enhanced",
    image: "/scientific_performance/p4.webp",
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
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(
        (el): el is HTMLDivElement => el !== null
      );
      if (cards.length < 2) return;

      // Keep card 0 visible; position cards 1..N below the viewport on GPU layers
      gsap.set(cards, { force3D: true });
      gsap.set(cards.slice(1), { yPercent: 100, force3D: true });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top 24px",
          end: () => `+=${(cards.length - 1) * 720}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      cards.slice(1).forEach((card, i) => {
        const prevCard = cards[i];
        tl.to(card, {
          yPercent: 0,
          force3D: true,
          ease: "power1.inOut",
          duration: 1,
        }).to(
          prevCard,
          {
            scale: 0.96,
            opacity: 0.6,
            force3D: true,
            ease: "power1.inOut",
            duration: 1,
          },
          "<"
        );
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="technology"
      className="relative w-full overflow-hidden bg-[#f5f1ec] text-[#1c1c1c] pt-14 pb-12"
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
          <h2 className="text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight text-[#1e1e1e]">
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

      {/* Pinned Stacked Cards Stage */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div
          ref={stageRef}
          className="relative h-[calc(100vh-48px)] min-h-[520px] max-h-[820px] w-full overflow-hidden rounded-lg bg-[#08101a] shadow-2xl"
        >
          {SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={{ zIndex: index + 1, contain: "layout paint" }}
              className="transform-gpu will-change-transform absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-5 sm:px-10"
            >
              {/* Slide Background Image */}
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                unoptimized
                priority
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/25"
              />

              {/* Centered Frosted Glass Content Card */}
              <div className="relative z-10 w-full max-w-[520px] border border-white/25 bg-[#0f2230]/45 px-6 py-7 sm:px-8 sm:py-8 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-[14px] sm:text-[16px] font-bold uppercase tracking-[0.06em] text-[#e11d1d]">
                    {slide.title}
                  </h3>
                  <span className="text-[9.5px] sm:text-[10px] font-normal uppercase tracking-[0.14em] text-zinc-200">
                    {slide.tag}
                  </span>
                </div>

                <div className="my-3.5 h-px w-full bg-gradient-to-r from-[#e11d1d]/80 via-white/30 to-[#3898ff]/70" />

                <p className="mx-auto max-w-[400px] text-center text-[12px] sm:text-[13px] leading-[1.65] text-zinc-100">
                  {slide.description}
                </p>
              </div>

              {/* Optional Bottom Stat Boxes (Slide 1) */}
              {slide.stats && (
                <div className="relative z-10 mt-10 grid w-full max-w-[660px] grid-cols-1 gap-3 sm:grid-cols-3">
                  {slide.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex flex-col items-center justify-center border border-white/15 bg-black/35 px-4 py-4 text-center backdrop-blur-sm"
                    >
                      <StatIcon type={stat.icon} />
                      <p className="mt-2 text-lg sm:text-xl font-bold text-[#e11d1d]">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-zinc-200">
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
            className="pointer-events-none absolute right-5 sm:right-10 lg:right-14 top-1/2 z-30 -translate-y-1/2"
          >
            <Image
              src="/freezetech_white_logo.webp"
              alt="FREEZETECH"
              width={44}
              height={320}
              unoptimized
              className="h-[210px] sm:h-[260px] lg:h-[300px] w-auto object-contain drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

