"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Mousewheel } from "swiper/modules";
import "swiper/css";

interface PerformanceCard {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
  image: string;
}

const PERFORMANCE_CARDS: PerformanceCard[] = [
  {
    id: "workwear-industry",
    indexLabel: "01 / INDUSTRIAL",
    title: "Workwear & Industry",
    description:
      "Cooling built into the workday. Heat-stress relief for sites, factories & logistics.",
    image: "/performance/app-work.jpg.png",
  },
  {
    id: "sports-fitness",
    indexLabel: "02 / SPORT",
    title: "Sports & Fitness",
    description:
      "Train harder when others fade. Race-day cooling for runners, cyclists & teams.",
    image: "/performance/app-sport.jpg.png",
  },
  {
    id: "outdoor-adventure",
    indexLabel: "03 / OUTDOOR",
    title: "Outdoor & Adventure",
    description:
      "UPF protection and moisture-activated cool on trails, rides and expeditions.",
    image: "/performance/article.relative.png",
  },
];

// Duplicate slides for seamless infinite looping with 2.55 visible on desktop
const SLIDES = [...PERFORMANCE_CARDS, ...PERFORMANCE_CARDS];

const emptySubscribe = () => () => {};

export default function Performance() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  return (
    <section
      id="applications"
      className="relative w-full overflow-hidden bg-[#f5f1ec] py-16 sm:py-24 text-[#1f1f1f]"
    >
      {/* Behind Right-Side Globe Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-0 w-[85%]  select-none"
      >
        <Image
          src="/performance/glob.webp"
          alt=""
          width={1100}
          height={960}
          unoptimized
          className="h-auto w-full object-contain object-right-top opacity-45"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Top Header Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.08] tracking-tight text-[#222222]">
            Where performance
            <br />
            meets everyday life.
          </h2>

          <p className="max-w-[380px] text-[12px] sm:text-[13px] leading-[1.6] text-[#555555] lg:text-right">
            Performance doesn&apos;t stop when temperature rises.
            <br />
            India-Climate-Weather-Heatwave
          </p>
        </div>
      </div>

      {/* Full-Width Swiper Carousel (No pagination or dots) */}
      <div className="relative z-10 mt-10 w-full lg:mt-12">
          {isClient ? (
            <Swiper
              modules={[Autoplay, Mousewheel]}
              loop
              grabCursor
              simulateTouch
              speed={700}
              slidesPerView="auto"
              spaceBetween={22}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              mousewheel={{
                forceToAxis: true,
                releaseOnEdges: true,
              }}
            >
              {SLIDES.map((card, index) => (
                <SwiperSlide
                  key={`${card.id}-${index}`}
                  className="!w-[85vw] sm:!w-[520px]"
                >
                  <article className="group relative h-[360px] w-full overflow-hidden bg-[#0a0f18] sm:h-[420px]">
                    {/* Background Image */}
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      unoptimized
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />

                    {/* 20% Black Opacity Overlay + Bottom Readability Gradient */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-black/20"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                    />

                    {/* Bottom-Left Content */}
                    <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8 text-white">
                      <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-zinc-300">
                        {card.indexLabel}
                      </span>

                      <h3 className="mt-2 text-2xl sm:text-[26px] font-normal tracking-tight text-white">
                        {card.title}
                      </h3>

                      <p className="mt-2 max-w-[340px] text-[11.5px] sm:text-[12px] leading-[1.55] text-zinc-200">
                        {card.description}
                      </p>

                      <Link
                        href={`#${card.id}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#38bdf8] transition-colors group-hover:text-sky-300"
                      >
                        <span>EXPLORE</span>
                        <svg
                          className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4.5 11.5L11.5 4.5" />
                          <path d="M5.5 4.5H11.5V10.5" />
                        </svg>
                      </Link>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="flex gap-5 overflow-hidden">
              {PERFORMANCE_CARDS.map((card) => (
                <div
                  key={card.id}
                  className="h-[360px] w-[85vw] shrink-0 bg-[#0a0f18] sm:h-[420px] sm:w-[520px]"
                />
              ))}
            </div>
          )}
        </div>

      {/* Bottom Scroll Hint */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <p className="mt-5 text-[10px] uppercase tracking-[0.18em] text-[#777777]">
          - SWIPE HORIZONTALLY -
        </p>
      </div>
    </section>
  );
}

