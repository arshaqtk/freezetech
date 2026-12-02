"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getMobileScroller } from "../../lib/mobileScroll";

gsap.registerPlugin(ScrollTrigger);

const PARTNERSHIP_ITEMS = [
  {
    title: "BRING ADVANCED COOLING TECHNOLOGY TO YOUR INDUSTRY",
    description:
      "We work with business, organisations and institutions looking to integrate specialised fabrics into their products, uniforms and performance apparel.",
    tags: ["Business partnership", "Cooling textile", "Product integration"],
  },
  {
    title:
      "WHETHER YOU ARE EXPLORING BULK REQUIREMENTS, CORPORATE UNIFORMS, DISTRIBUTION OR PRODUCT COLLABORATIONS, WE'D LOVE TO HEAR FROM YOU",
    description: "",
    tags: [
      "Bulk requirements",
      "Corporate uniforms",
      "Distribution",
      "Collaboration",
    ],
  },
  {
    title:
      "PARTNER WITH FREEZETECH FOR CUSTOMISED COOLING SOLUTIONS, LARGER VOLUMES AND LONG-TERM COLLABORATIONS.",
    description: "",
    tags: ["Custom solutions", "Bulk orders", "Long-term partnerships"],
  },
];

export default function BusinessPartnerships() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(max-width: 639px)", () => {
      const items = listRef.current?.querySelectorAll("[data-partnership-item]");
      if (!items?.length) return;

      items.forEach((item) => {
        gsap.from(item, {
          y: 36,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          force3D: true,
          clearProps: "transform",
          scrollTrigger: {
            trigger: item,
            scroller: getMobileScroller(),
            start: "top 86%",
            once: true,
            invalidateOnRefresh: true,
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="business-partnerships"
      className="relative z-30 -mt-8 w-full overflow-hidden rounded-t-4xl bg-[#f5f1ec] text-[#1f1f1f] shadow-[0_-16px_48px_rgba(0,0,0,0.3)]"
    >
      {/* Subtle Right-Side Globe Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-0 w-[75%] max-w-[920px] select-none"
      >
        <Image
          src="/performance/glob.webp"
          alt=""
          width={920}
          height={820}
          unoptimized
          className="h-auto w-full object-contain object-right-top opacity-45"
        />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-12 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[0.55fr_1.45fr] lg:gap-16 lg:px-14 lg:py-20">
        {/* Left Column */}
        <div className="flex flex-col justify-between">
          <div>
            <h2 className="text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight text-[#222222]">
              Business
              <br />
              Partnerships
            </h2>

            <p className="mt-5 max-w-[270px] text-[12.5px] sm:text-[13px] leading-[1.6] text-[#555555]">
              Collaborate with FREEZETECH to bring advanced cooling textile
              solutions to your industry.
            </p>
          </div>

          <div className="mt-10 lg:mt-0">
            <Link
              href="#contact"
              className="group inline-flex items-center gap-3 border border-black/10 border-l-2 border-l-[#dc2626] bg-[#e6dfd7] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#222222] transition-colors hover:bg-[#ddd4ca]"
            >
              <span>EXPLORE PARTNERSHIPS</span>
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

        {/* Right Column: Full-Width Partnership Rows */}
        <div ref={listRef} className="flex flex-col">
          {PARTNERSHIP_ITEMS.map((item, idx) => (
            <div
              key={idx}
              data-partnership-item
              className={`group flex items-center justify-between gap-6 py-7 transition-colors ${
                idx === 0 ? "pt-0" : ""
              } ${
                idx < PARTNERSHIP_ITEMS.length - 1
                  ? "border-b border-black/15"
                  : "pb-0"
              }`}
            >
              <div className="flex-1 min-w-0">
                <h3 className="text-[13px] sm:text-[14px] font-semibold uppercase leading-[1.45] tracking-[0.04em] text-[#222222]">
                  {item.title}
                </h3>

                {item.description && (
                  <p className="mt-2.5 text-[12px] sm:text-[12.5px] leading-[1.6] text-[#555555]">
                    {item.description}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-y-1 text-[10.5px] text-[#666666]">
                  {item.tags.map((tag, tagIdx) => (
                    <span key={tag} className="inline-flex items-center">
                      {tag}
                      {tagIdx < item.tags.length - 1 && (
                        <span className="mx-2.5 text-black/25">|</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href="#contact"
                aria-label={`Learn more about ${item.title}`}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] bg-[#222222] text-white transition-transform duration-200 hover:scale-105 hover:bg-[#dc2626]"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3.5 8h9" />
                  <path d="M8.5 4l4 4-4 4" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
