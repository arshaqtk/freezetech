"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";

const SHOP_LINKS = [
  { label: "Shop All", href: "#shop" },
  { label: "Tops", href: "#tops" },
  { label: "Accessories", href: "#accessories" },
  { label: "Core", href: "#core" },
  { label: "Alpha(if available)", href: "#alpha" },
];

const EXPLORE_LINKS = [
  { label: "Our Technology", href: "#technology" },
  { label: "Applications", href: "#applications" },
  { label: "Accessories", href: "#accessories" },
  { label: "About Us", href: "#about" },
  { label: "Partnerships", href: "#partnerships" },
];

const SUPPORT_LINKS = [
  { label: "Contact Us", href: "#contact" },
  { label: "FAQs", href: "#faqs" },
  { label: "Shipping Policy", href: "#shipping" },
  { label: "Returns & Exchanges", href: "#returns" },
  { label: "Product Care", href: "#care" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="relative w-full overflow-hidden bg-[#040a16] text-white">
      {/* Background Runner Image */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/footer/Runners Against the Dawn Glow 1.webp"
          alt=""
          fill
          className="object-cover object-center opacity-100"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040b18]/60 via-[#050d1d]/30 to-[#040a16]/70" />
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-10 pb-6 sm:pt-14 sm:pb-8 sm:px-10 lg:px-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_0.9fr_1fr_1.45fr] lg:gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex flex-col items-start">
              <span className="inline-flex items-start text-[26px] font-bold uppercase tracking-[0.06em] text-white leading-none">
                FREEZETECH
                <sup className="ml-0.5 mt-0.5 text-[9px] font-semibold tracking-normal text-zinc-300">
                  ®
                </sup>
              </span>
              <span
                aria-hidden="true"
                className="mt-2 flex h-[10px] w-[142px] items-center justify-center overflow-hidden"
              >
                <Image
                  src="/freezetech_white_logo.webp"
                  alt=""
                  width={191}
                  height={2416}
                  unoptimized
                  className="h-[180px] w-auto -rotate-90 object-contain -translate-x-3"
                />
              </span>
            </Link>

            <p className="mt-6 max-w-[235px] text-[12.5px] leading-[1.6] text-zinc-400">
              Japanese textile innovation.
              <br />
              Advanced cooling performance.
              <br />
              Engineered in Japan, built for heat everywhere.
            </p>
          </div>

          {/* Navigation Columns (3-col row on mobile, transparent on lg) */}
          <div className="col-span-2 grid grid-cols-3 gap-4 sm:gap-6 md:col-span-2 lg:contents">
          {/* Shop Column */}
          <div>
            <h3 className="text-[11px] sm:text-[11.5px] font-normal text-zinc-400">Shop</h3>
            <ul className="mt-3 sm:mt-4 space-y-2 sm:space-y-2.5">
              {SHOP_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[11.5px] sm:text-[12.5px] text-zinc-200 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Column */}
          <div>
            <h3 className="text-[11px] sm:text-[11.5px] font-normal text-zinc-400">Explore</h3>
            <ul className="mt-3 sm:mt-4 space-y-2 sm:space-y-2.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[11.5px] sm:text-[12.5px] text-zinc-200 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support Column */}
          <div>
            <h3 className="text-[11px] sm:text-[11.5px] font-normal text-zinc-400">
              Customer Support
            </h3>
            <ul className="mt-3 sm:mt-4 space-y-2 sm:space-y-2.5">
              {SUPPORT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[11.5px] sm:text-[12.5px] text-zinc-200 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          </div>

          {/* Newsletter & Socials Column */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-[11.5px] font-medium text-[#5c8dd6]">
              Subscribe Our News Letter
            </h3>
            <p className="mt-2.5 text-[12px] leading-[1.55] text-zinc-300">
              Be the first to discover new collections,
              <br />
              product innovations and
              <br />
              updates from FREEZETECH
            </p>

            <form
              onSubmit={handleSubscribe}
              className="mt-4 flex h-10 w-full sm:max-w-[300px]"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Email address"
                aria-label="Email address"
                className="flex-1 min-w-0 border border-white/25 border-r-0 bg-white/[0.04] px-3.5 text-[12px] text-white placeholder:text-zinc-400 focus:border-white/50 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#d92626] text-[#09090b] transition-colors hover:bg-[#ef2b2b]"
              >
                <svg
                  className="h-3.5 w-3.5"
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
              </button>
            </form>

            {subscribed && (
              <p className="mt-2 text-[11px] text-sky-300">
                Thanks for subscribing to FREEZETECH updates.
              </p>
            )}

            {/* Social Icons */}
            <div className="mt-4 flex items-center gap-2.5">
              {/* Facebook */}
              <a
                href="#facebook"
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="#instagram"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="#youtube"
                aria-label="YouTube"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8L15.5 12 10 15.2z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/60 hover:bg-white/10"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.9 8.5a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8zM5.2 19.5V10h3.3v9.5H5.2zm5.4 0V10h3.1v1.3h.1c.4-.8 1.5-1.6 3.1-1.6 3.3 0 3.9 2.2 3.9 5v4.8h-3.3v-4.3c0-1 0-2.3-1.4-2.3s-1.7 1.1-1.7 2.2v4.4h-3.8z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Spec Bar */}
        <div className="mt-10 sm:mt-14 border-t border-white/15 pt-5 flex flex-col gap-2 sm:gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-zinc-400">
            © 2026 Tapclone | All rights reserved
          </p>
          <p className="text-[10.5px] uppercase tracking-[0.06em] text-zinc-400">
            8.3°C COOLING DIFFERENCE* &bull; UPF 50+ (BLACK) / UPF 35 (WHITE)
          </p>
        </div>

        {/* Giant FREEZETECH Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none mt-4 -mb-4 sm:-mb-6"
        >
          <Image
            src="/footer/FREEZETECH.webp"
            alt=""
            width={3584}
            height={434}
            className="w-full h-auto opacity-100"
          />
        </div>
      </div>
    </footer>
  );
}
