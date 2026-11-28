"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Mousewheel, Navigation } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";

interface ProductItem {
  id: string;
  badge: string;
  title: string;
  price: string;
  description: string;
  rating: string;
  reviews: number;
  image: string;
}

const PRODUCTS: ProductItem[] = [
  {
    id: "cooling-t-shirts",
    badge: "BESTSELLER",
    title: "COOLING T-SHIRTS",
    price: "₹2,499",
    description:
      "Performance cooling baselayer with moisture-activated cooling comfort.",
    rating: "4.8",
    reviews: 412,
    image: "/product/product-tee2.png.png",
  },
  {
    id: "long-sleeve-cooling-tops",
    badge: "NEW",
    title: "LONG-SLEEVE COOLING TOPS",
    price: "₹1,799",
    description:
      "Everyday performance tee that switches on active cooling in motion.",
    rating: "4.7",
    reviews: 286,
    image: "/product/product-longsleeve2.png.png",
  },
  {
    id: "cooling-arm-sleeves",
    badge: "UPF 40+",
    title: "COOLING ARM SLEEVES",
    price: "₹899",
    description:
      "Outdoor performance sleeves with UPF protection and breathable stretch.",
    rating: "4.9",
    reviews: 530,
    image: "/product/product-sleeves2.png.png",
  },
  {
    id: "performance-accessories",
    badge: "KIT",
    title: "PERFORMANCE ACCESSORIES",
    price: "₹1,499",
    description:
      "Performance essentials: cooling towel, arm sleeves, and breathable cap.",
    rating: "4.8",
    reviews: 178,
    image: "/product/product-accessories.png.png",
  },
];

// 8 slides (even multiple) ensures Swiper loop + 4-up desktop view never shows gaps
const SLIDES = [...PRODUCTS, ...PRODUCTS];

type ProgressSlideEl = HTMLElement & { progress?: number };

const emptySubscribe = () => () => {};

export default function Products() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);

  const syncStaggerWave = useCallback(
    (swiper: SwiperInstance, durationMs = 0) => {
      if (!swiper.slides?.length) return;
      const isDesktop =
        typeof window !== "undefined" && window.innerWidth >= 1024;
      const amplitude = isDesktop ? 16 : 10; // 32px total step on desktop

      swiper.slides.forEach((slideEl) => {
        const card = slideEl.querySelector<HTMLElement>("[data-product-card]");
        if (!card) return;

        const progress = (slideEl as ProgressSlideEl).progress ?? 0;
        const y = (1 - Math.cos(progress * Math.PI)) * amplitude;

        if (durationMs > 0) {
          gsap.to(card, {
            y,
            duration: durationMs / 1000,
            ease: "power2.out",
            force3D: true,
            overwrite: "auto",
          });
        } else {
          gsap.set(card, { y, force3D: true });
        }
      });
    },
    []
  );

  useEffect(() => {
    return () => {
      const slides = swiperRef.current?.slides;
      if (!slides) return;
      slides.forEach((slideEl) => {
        const card = slideEl.querySelector("[data-product-card]");
        if (card) gsap.killTweensOf(card);
      });
    };
  }, []);

  return (
    <section
      id="products"
      className="relative w-full overflow-hidden bg-[#030611] py-10 sm:py-15 text-white"
    >
      <div className="mx-auto max-w-360 px-6 sm:px-10 lg:px-14">
        {/* Top Header Row */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <h2 className=" font-mono text-4xl sm:text-5xl lg:text-[56px] font-normal leading-[1.08] tracking-tight text-white">
            Engineered
            <br />
            for every move.
          </h2>

          <div className="flex flex-col items-start gap-6 lg:items-end font-mono">
            <p className="max-w-97.5 text-[12px] sm:text-[13px] leading-[1.6] text-zinc-300 lg:text-right">
              From everyday performance wear to specialised cooling accessories,
              discover a collection designed to make time spent in the heat more
              comfortable
            </p>

            {/* Prev/Next Controllers + View All CTA */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="flex items-center gap-2"
                role="group"
                aria-label="Product carousel navigation"
              >
                <button
                  ref={prevBtnRef}
                  type="button"
                  aria-label="Previous product"
                  className="flex h-10 w-10 items-center justify-center border border-white/15 bg-[#0d111d] text-zinc-200 transition-all duration-200 hover:border-[#dc2626] hover:bg-[#141a2b] hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M10 3.5L5.5 8L10 12.5" />
                  </svg>
                </button>
                <button
                  ref={nextBtnRef}
                  type="button"
                  aria-label="Next product"
                  className="flex h-10 w-10 items-center justify-center border border-white/15 bg-[#0d111d] text-zinc-200 transition-all duration-200 hover:border-[#dc2626] hover:bg-[#141a2b] hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                >
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 3.5L10.5 8L6 12.5" />
                  </svg>
                </button>
              </div>

              <Link
                href="#products"
                className="group inline-flex h-10 items-center gap-3 border border-white/15 border-l-2 border-l-[#dc2626] bg-[#0d111d] px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white/30 hover:bg-[#141a2b]"
              >
                <span>VIEW ALL PRODUCTS</span>
                <span className="inline-flex h-4 w-4 items-center justify-center rounded-xs bg-gradient-to-br from-white via-sky-200 to-sky-400 text-[#0c1626] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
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

        {/* Swiper Carousel + GSAP Alternating Step Wave */}
        <div className="mt-12 lg:mt-14">
          {isClient ? (
            <Swiper
              modules={[Autoplay, Mousewheel, Navigation]}
              loop
              watchSlidesProgress
              grabCursor
              simulateTouch
              speed={750}
              slidesPerView={1.2}
              spaceBetween={24}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 24 },
                1024: { slidesPerView: 4, spaceBetween: 24 },
              }}
              autoplay={{
                delay: 2600,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              mousewheel={{
                forceToAxis: true,
                releaseOnEdges: true,
              }}
              navigation={{ enabled: true }}
              onBeforeInit={(swiper) => {
                if (
                  swiper.params.navigation &&
                  typeof swiper.params.navigation !== "boolean"
                ) {
                  swiper.params.navigation.prevEl = prevBtnRef.current;
                  swiper.params.navigation.nextEl = nextBtnRef.current;
                }
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                syncStaggerWave(swiper, 0);
              }}
              onProgress={(swiper) => {
                syncStaggerWave(swiper, 0);
              }}
              onSetTransition={(swiper, duration) => {
                syncStaggerWave(swiper, duration);
              }}
              onResize={(swiper) => {
                syncStaggerWave(swiper, 0);
              }}
              className="pb-10!"
            >
              {SLIDES.map((product, index) => (
                <SwiperSlide key={`${product.id}-${index}`}>
                  <article
                    data-product-card
                    className="group flex flex-col will-change-transform"
                  >
                    {/* Product Image Card */}
                    <div className="relative aspect-3/4 w-full overflow-hidden bg-[#0c1220]">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        unoptimized
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />

                      {/* Top-Left Badge */}
                      <span className="absolute left-3 top-3 z-10 bg-[#38bdf8] px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#05111d]">
                        {product.badge}
                      </span>
                    </div>

                    {/* Card Details */}
                    <div className="mt-4 flex flex-col">
                      <div className="flex items-start justify-between gap-3 font-mono">
                        <h3 className="text-[12.5px] font-bold uppercase tracking-[0.06em] text-white">
                          {product.title}
                        </h3>
                        {/* <span className="shrink-0 text-[13px] font-bold text-white">
                          {product.price}
                        </span> */}
                      </div>

                      <div className="mt-2 flex items-start justify-between gap-4">
                        <p className="line-clamp-2 text-[11px] leading-[1.5] text-zinc-400">
                          {product.description}
                        </p>

                        <div className="flex shrink-0 flex-col items-end text-[10.5px] leading-tight">
                          <span className="inline-flex items-center gap-1 font-medium text-zinc-200">
                            <svg
                              className="h-3 w-3 text-amber-400"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 0 0 .95.69h4.17c.969 0 1.371 1.24.588 1.81l-3.374 2.452a1 1 0 0 0-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.374-2.452a1 1 0 0 0-1.175 0l-3.374 2.452c-.784.57-1.838-.196-1.539-1.118l1.287-3.966a1 1 0 0 0-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.17a1 1 0 0 0 .95-.69l1.291-3.967z" />
                            </svg>
                            {product.rating}
                          </span>
                          <span className="mt-0.5 text-[10px] text-zinc-500">
                            ({product.reviews})
                          </span>
                        </div>
                      </div>

                      <Link
                        href={`#${product.id}`}
                        className="mt-3.5 inline-flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#3b82f6] transition-colors group-hover:text-sky-300"
                      >
                        <span>EXPLORE PRODUCT</span>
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
            <div className="grid grid-cols-1 gap-6 pb-10 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
              {PRODUCTS.map((product, idx) => (
                <div
                  key={product.id}
                  className={idx % 2 === 1 ? "lg:mt-8" : ""}
                >
                  <div className="relative aspect-[3/4] w-full bg-[#0c1220]" />
                  <div className="mt-4 h-[92px]" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
