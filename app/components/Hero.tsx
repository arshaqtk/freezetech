"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./Navbar";
import HistoryAndTechnology from "./HistoryAndTechnology";

gsap.registerPlugin(ScrollTrigger);

const STORY_PARAGRAPHS = [
  "In a world that grows warmer, comfort should never stand still.",
  "Inspired by Japanese innovation and driven by the science of cooling, FREEZETECH transforms advanced textile technology into a more comfortable everyday experience.",
  "Through thoughtful engineering and continuous discovery, we bring cooling performance closer to the people who need it — at work, in motion, and in the moments in between.",
  "Designed in cool comfort. Created to move with life, engineered to keep your body balanced when the heat rises.",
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

    const ctx = gsap.context(() => {
      const getScrollDistance = () =>
        Math.max(0, track.scrollHeight - mask.clientHeight * 0.25);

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
        Math.max(0, historyLayer.scrollHeight - section.clientHeight);

      gsap.set(videoBox, {
        clipPath: "inset(0px 0px 0px 0px round 0px)",
        force3D: true,
      });
      gsap.set(videoEl, { scale: 1, force3D: true });
      const timelineLines = section.querySelectorAll("[data-timeline-line]");

      gsap.set(historyLayer, { opacity: 0, y: 0 });
      gsap.set(glob, { xPercent: 55, opacity: 0, force3D: true });
      gsap.set(city, { yPercent: 60, opacity: 0, force3D: true });
      gsap.set(heading, { x: -48, opacity: 0, force3D: true });
      gsap.set(leftTimeline, { x: -160, scale: 0.9, opacity: 0, force3D: true });
      gsap.set(rightTimeline, { x: 160, scale: 0.9, opacity: 0, force3D: true });
      gsap.set(timelineLines, { scaleX: 0, force3D: true });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () =>
            `+=${Math.max(3200, getScrollDistance() * 1.45 + 1950)}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Phase 1: Scroll all story paragraphs completely through the readable window to the top
      tl.to(track, {
        y: () => -getScrollDistance(),
        force3D: true,
        ease: "none",
        duration: 0.62,
      })
        // Phase 2: Fade out Hero UI and GPU-crop video smoothly into History & Technology slot
        .to(
          heroUi,
          {
            opacity: 0,
            ease: "power2.out",
            duration: 0.12,
          },
          ">"
        )
        .to(
          historyLayer,
          {
            opacity: 1,
            ease: "power2.out",
            duration: 0.24,
          },
          "<+0.04"
        )
        .to(
          videoBox,
          {
            clipPath: () => getTargetClipPath(),
            force3D: true,
            ease: "power3.inOut",
            duration: 0.5,
          },
          "<"
        )
        .to(
          glob,
          {
            xPercent: 6,
            opacity: 1,
            force3D: true,
            ease: "power2.out",
            duration: 0.45,
          },
          "<+0.02"
        )
        .to(
          city,
          {
            yPercent: 0,
            opacity: 1,
            force3D: true,
            ease: "power2.out",
            duration: 0.45,
          },
          "<+0.04"
        )
        .to(
          heading,
          {
            x: 0,
            opacity: 1,
            force3D: true,
            ease: "power2.out",
            duration: 0.24,
          },
          "<"
        )
        .to(
          [leftTimeline, rightTimeline],
          {
            x: 0,
            scale: 1,
            opacity: 1,
            force3D: true,
            ease: "power3.out",
            duration: 0.45,
          },
          "<+0.06"
        )
        .to(
          timelineLines,
          {
            scaleX: 1,
            force3D: true,
            ease: "power2.out",
            duration: 0.42,
          },
          "<+0.05"
        )
        // Phase 3: Scroll History & Technology upward to reveal the full Tokyo skyline
        .to(
          [historyLayer, videoBox],
          {
            y: () => -getHistoryScroll(),
            force3D: true,
            ease: "none",
            duration: 0.28,
          },
          ">"
        )
        .to(
          glob,
          {
            xPercent: -6,
            force3D: true,
            ease: "none",
            duration: 0.28,
          },
          "<"
        )
        .to(
          city,
          {
            yPercent: -10,
            force3D: true,
            ease: "none",
            duration: 0.28,
          },
          "<"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-hero-section
      className="relative h-screen w-full overflow-hidden bg-[#f5f1ec]"
    >
      {/* Destination Layer: History & Technology (145vh tall so skyline reveals on scroll) */}
      <div
        ref={historyLayerRef}
        className="absolute inset-x-0 top-0 z-10 will-change-transform"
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
        className="pointer-events-none absolute left-0 top-[29px] z-30 h-[calc(100%-29px)] w-full overflow-hidden will-change-[clip-path,transform]"
      >
        <video
          ref={videoElRef}
          className="h-full w-full object-cover will-change-transform"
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
        className="relative z-40 flex h-full w-full flex-col pt-[94px]"
      >
        {/* Left-Side Red Atmospheric Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 top-[29px] -z-10 bg-[linear-gradient(90deg,rgba(153,27,27,0.62)_0%,rgba(127,29,29,0.28)_22%,rgba(69,10,10,0.08)_42%,transparent_62%)]"
        />

        <Navbar />

        {/* Sub-Navbar Tagline Strip */}
        <div className="relative z-10 mt-2 w-full px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-[1440px]">
            <div className="h-px w-full bg-gradient-to-r from-[#8c2323]/60 via-white/20 to-[#2563eb]/50" />
            <div className="py-2.5 text-center">
              <p className="text-[11px] sm:text-xs font-normal uppercase tracking-[0.22em] text-zinc-100">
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
            className="h-full w-full max-w-180 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.35)_20%,black_36%,black_56%,rgba(0,0,0,0.35)_72%,rgba(0,0,0,0.15)_90%,transparent_100%)]"
          >
            {/* Starts hidden below the bottom edge on load and scrolls up into the readable band */}
            <div
              ref={trackRef}
              className="font-mono will-change-transform space-y-10 pt-[88vh] pb-[64vh]"
            >
              {STORY_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`text-[15px] text-left sm:text-[17px] leading-[1.8] tracking-[0.02em] drop-shadow-[0_1px_10px_rgba(0,0,0,0.75)] ${
                    // idx === 0
                    //   ? "font-semibold text-white"
                      // : 
                      "font-light text-zinc-100"
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
