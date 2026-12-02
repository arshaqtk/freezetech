"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Navbar from "../layout/Navbar";
import HistoryAndTechnology from "./HistoryAndTechnology";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const STORY_PARAGRAPHS = [
  "In a world that grows warmer, comfort should never stand still.",
  "Inspired by Japanese innovation and driven by the science of cooling, FREEZETECH transforms advanced textile technology into a more comfortable everyday experience.",
  "Through thoughtful engineering and continuous discovery, we bring cooling performance closer to the people who need it — at work, in motion, and in the moments in between.",
  "Designed in cool comfort. Created to move with life, engineered to keep your body balanced when the heat rises.",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const heroUiRef = useRef<HTMLDivElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const videoBoxRef = useRef<HTMLDivElement>(null);
  const videoElRef = useRef<HTMLVideoElement>(null);
  const historyLayerRef = useRef<HTMLDivElement>(null);
  const videoSlotRef = useRef<HTMLDivElement>(null);
  const globRef = useRef<HTMLDivElement>(null);
  const cityRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const leftTimelineRef = useRef<HTMLDivElement>(null);
  const rightTimelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const heroUi = heroUiRef.current;
    const mask = maskRef.current;
    const track = trackRef.current;
    const videoBox = videoBoxRef.current;
    const videoEl = videoElRef.current;
    const historyLayer = historyLayerRef.current;
    const videoSlot = videoSlotRef.current;
    const glob = globRef.current;
    const city = cityRef.current;
    const heading = headingRef.current;
    const leftTimeline = leftTimelineRef.current;
    const rightTimeline = rightTimelineRef.current;

    if (
      !section ||
      !heroUi ||
      !mask ||
      !track ||
      !videoBox ||
      !videoEl ||
      !historyLayer ||
      !videoSlot ||
      !glob ||
      !city ||
      !heading ||
      !leftTimeline ||
      !rightTimeline
    ) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    const setupHeroTimeline = (isMobileMode: boolean) => {
      const getScrollDistance = () =>
        Math.max(0, track.scrollHeight - mask.clientHeight);

      const getTargetClipPath = () => {
        const boxRect = videoBox.getBoundingClientRect();
        const slotRect = videoSlot.getBoundingClientRect();
        const top = Math.max(0, slotRect.top - boxRect.top);
        const right = Math.max(0, boxRect.right - slotRect.right);
        const bottom = Math.max(0, boxRect.bottom - slotRect.bottom);
        const left = Math.max(0, slotRect.left - boxRect.left);
        return `inset(${top}px ${right}px ${bottom}px ${left}px round 4px)`;
      };

      const getHistoryScroll = () =>
        isMobileMode
          ? 0
          : Math.max(0, historyLayer.scrollHeight - section.clientHeight);

      gsap.set(videoBox, {
        clipPath: "inset(0px 0px 0px 0px round 0px)",
        force3D: true,
      });
      gsap.set(videoEl, { scale: 1, force3D: true });
      const timelineLines = section.querySelectorAll("[data-timeline-line]");

      gsap.set(historyLayer, { opacity: 0, y: 0 });
      gsap.set(glob, { xPercent: 55, opacity: 0, force3D: true });
      gsap.set(city, {
        xPercent: 0,
        yPercent: isMobileMode ? 25 : 60,
        opacity: 0,
        force3D: true,
      });
      gsap.set(heading, { x: -48, opacity: 0, force3D: true });
      gsap.set(leftTimeline, { x: -160, scale: 0.9, opacity: 0, force3D: true });
      gsap.set(rightTimeline, { x: 160, scale: 0.9, opacity: 0, force3D: true });
      gsap.set(timelineLines, { scaleX: 0, force3D: true });

      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: isMobileMode
          ? {
              trigger: section,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.2,
              invalidateOnRefresh: true,
            }
          : {
              trigger: section,
              start: "top top",
              end: () => `+=${Math.max(3800, getScrollDistance() * 1.6 + 2400)}`,
              pin: true,
              pinSpacing: true,
              scrub: 0.4,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
      });

      // Phase 1: story text scrolls up
      tl.to(track, {
        y: () => -getScrollDistance(),
        ease: "none",
        duration: 0.62,
      })
        // Phase 2: overlapping morph into History & Technology
        .addLabel("morph", "-=0.14")
        .to(heroUi, { opacity: 0, ease: "power1.inOut", duration: 0.22 }, "morph")
        .to(
          historyLayer,
          { opacity: 1, ease: "power1.inOut", duration: 0.32 },
          "morph+=0.06"
        )
        .to(
          videoBox,
          {
            clipPath: () => getTargetClipPath(),
            ease: "power2.inOut",
            duration: 0.62,
          },
          "morph"
        )
        .to(
          glob,
          { xPercent: 6, opacity: 1, ease: "power2.out", duration: 0.62 },
          "morph+=0.1"
        )
        .to(
          city,
          { yPercent: 0, opacity: 1, ease: "power2.out", duration: 0.62 },
          "morph+=0.16"
        )
        .to(
          heading,
          { x: 0, opacity: 1, ease: "power2.out", duration: 0.36 },
          "morph+=0.3"
        )
        .to(
          [leftTimeline, rightTimeline],
          { x: 0, scale: 1, opacity: 1, ease: "power2.out", duration: 0.5 },
          "morph+=0.26"
        )
        .to(
          timelineLines,
          { scaleX: 1, ease: "power2.out", duration: 0.45 },
          "morph+=0.42"
        )
        // Phase 3: overlapping reveal of Tokyo skyline
        .addLabel("reveal", "-=0.12")
        .to(
          [historyLayer, videoBox],
          { y: () => -getHistoryScroll(), ease: "power1.inOut", duration: 0.42 },
          "reveal"
        )
        .to(glob, { xPercent: -6, ease: "none", duration: 0.42 }, "reveal")
        .to(
          city,
          {
            xPercent: isMobileMode ? -22 : 0,
            yPercent: isMobileMode ? 0 : -10,
            ease: "none",
            duration: 0.42,
          },
          "reveal"
        );
    };

    mm.add("(max-width: 639px)", () => setupHeroTimeline(true));
    mm.add("(min-width: 640px)", () => setupHeroTimeline(false));

    const handleRefresh = () => ScrollTrigger.refresh();
    videoEl.play().catch(() => {});
    if (document.readyState !== "complete") {
      window.addEventListener("load", handleRefresh, { once: true });
    }
    videoEl.addEventListener("loadeddata", handleRefresh, { once: true });

    return () => {
      window.removeEventListener("load", handleRefresh);
      videoEl.removeEventListener("loadeddata", handleRefresh);
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-hero-section
      className="relative h-[calc(100dvh+1100px)] sm:h-screen w-full overflow-x-clip sm:overflow-hidden bg-[#f5f1ec]"
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden sm:relative sm:h-screen">
      {/* Destination Layer: History & Technology (138vh tall so skyline reveals on scroll) */}
      <div
        ref={historyLayerRef}
        className="absolute inset-x-0 top-0 z-10 h-full sm:h-auto will-change-transform"
      >
        <HistoryAndTechnology
          videoSlotRef={videoSlotRef}
          globRef={globRef}
          cityRef={cityRef}
          headingRef={headingRef}
          leftTimelineRef={leftTimelineRef}
          rightTimelineRef={rightTimelineRef}
        />
      </div>

      {/* Morphing Video Container (fullscreen below announcement bar -> center card) */}
      <div
        ref={videoBoxRef}
        style={{ transform: "translateZ(0)" }}
        className="pointer-events-none absolute left-0 top-[22px] sm:top-[29px] z-30 h-[calc(100%-22px)] sm:h-[calc(100%-29px)] w-full overflow-hidden will-change-[clip-path]"
      >
        <video
          ref={videoElRef}
          suppressHydrationWarning
          className="h-full w-full object-cover"
          src="/videos/hero.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </div>

      {/* Hero Foreground UI (Navbar, Tagline Strip, Scrollable Copy) */}
      <div
        ref={heroUiRef}
        className="relative z-40 flex h-full w-full flex-col pt-[76px] sm:pt-[94px]"
      >
        {/* Left-Side Red Atmospheric Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[29px] -z-10 hidden sm:block bg-[linear-gradient(90deg,rgba(153,27,27,0.62)_0%,rgba(127,29,29,0.28)_22%,rgba(69,10,10,0.08)_42%,transparent_62%)]"
        />

        <Navbar />

        {/* Sub-Navbar Tagline Strip */}
        <div className="relative z-10 mt-1 sm:mt-2 w-full px-4 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <div className="h-px w-full bg-gradient-to-r from-[#8c2323]/60 via-white/20 to-[#2563eb]/50" />
            <div className="py-2 sm:py-2.5 text-center">
              <p className="text-[10px] sm:text-xs font-normal uppercase tracking-[0.2em] sm:tracking-[0.22em] text-zinc-100">
                BEAT THE HEAT. KEEP YOUR EDGE
              </p>
            </div>
            <div className="h-px w-full bg-gradient-to-r from-[#8c2323]/60 via-white/20 to-[#2563eb]/50" />
          </div>
        </div>

        {/* Centered Full-Height Scroll-Scrubbed Story Container */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 min-h-0 items-stretch justify-center px-6 sm:px-10 lg:px-14 pb-6">
          <div
            ref={maskRef}
            className="h-full w-full max-w-180 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.35)_20%,black_36%,black_62%,rgba(0,0,0,0.35)_78%,rgba(0,0,0,0.12)_92%,transparent_100%)]"
          >
            {/* Initially positioned in the lower third and scrolls up into the spotlight band */}
            <div
              ref={trackRef}
              className="font-mono will-change-transform space-y-10 pt-[58vh] pb-[42vh]"
            >
              {STORY_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] text-left sm:text-[17px] font-light leading-[1.8] tracking-[0.02em] text-zinc-100 drop-shadow-[0_1px_10px_rgba(0,0,0,0.75)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
