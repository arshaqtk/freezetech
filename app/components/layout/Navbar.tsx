"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const LEFT_LINKS = [
  { label: "HOME", href: "/" },
  { label: "TECHNOLOGY", href: "#technology" },
  { label: "PRODUCTS", href: "#products" },
  { label: "PARTNERSHIPS", href: "#partnerships" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50 w-full select-none">
      {/* Top Announcement Bar */}
      <div className="w-full bg-[#181c22] border-b border-white/[0.06] py-1 sm:py-1.5 px-4 text-center">
        <p className="text-[10px] sm:text-[11px] font-normal tracking-[0.14em] text-[#d5dade] font-sans">
          20% offer on first order
        </p>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full transition-colors duration-200 ${
          mobileOpen
            ? "bg-[#0b0e14]/95 backdrop-blur-md lg:bg-transparent lg:backdrop-blur-none"
            : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-13 sm:h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-12"
        >
          {/* Mobile Menu Toggle (< lg) */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-sm border border-white/15 text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
            >
              {mobileOpen ? (
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>

          {/* Left Links (Desktop) */}
          <ul className="hidden lg:flex items-center gap-7 xl:gap-9 justify-self-start">
            {LEFT_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-zinc-200 transition-colors duration-200 hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Center Brand Logo */}
          <Link
            href="/"
            className="group flex flex-col items-center justify-self-center"
            aria-label="FREEZETECH Home"
          >
            <span className="relative inline-flex items-start text-[16px] sm:text-[22px] font-bold uppercase tracking-[0.06em] text-white leading-none">
              FREEZETECH
              <sup className="ml-0.5 -mt-0.5 text-[7px] sm:text-[8px] font-semibold tracking-normal text-zinc-300">
                ™
              </sup>
            </span>
            {/* Thermal Gradient Bar Image */}
            <span
              aria-hidden="true"
              className="mt-0.5 sm:mt-1 flex h-[6px] sm:h-[8px] w-[72px] sm:w-[86px] items-center justify-center overflow-hidden"
            >
              <Image
                src="/freezetech_white_logo.webp"
                alt=""
                width={191}
                height={2416}
                unoptimized
                className="h-[110px] w-auto -rotate-90 object-contain -translate-x-2"
              />
            </span>
          </Link>

          {/* Right Actions */}
          <div className="flex items-center justify-self-end">
            <Link
              href="#contact"
              className="hidden lg:inline-block text-[11.5px] font-medium uppercase tracking-[0.16em] text-zinc-200 transition-colors duration-200 hover:text-white"
            >
              CONTACT
            </Link>

            {/* Vertical Red Divider */}
            <span
              aria-hidden="true"
              className="hidden lg:block mx-5 h-5 w-px bg-[#b91c1c]/80"
            />

            {/* SHOP NOW CTA */}
            <Link
              href="#shop"
              className="hidden sm:inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:text-sky-200 group"
            >
              <span>SHOP NOW</span>
              {/* <span className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] bg-gradient-to-br from-white via-sky-200 to-sky-400 text-[#0c1626] shadow-[0_0_8px_rgba(125,211,252,0.45)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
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
              </span> */}
            </Link>

            {/* Red-Bordered Cart / Bag Button */}
            <button
              type="button"
              aria-label="Shopping bag"
              className="ml-4 sm:ml-5 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center border border-[#dc2626] bg-[#dc2626]/[0.06] text-[#ef2323] transition-colors duration-200 hover:border-[#ff3b3b] hover:bg-[#dc2626]/15 hover:text-[#ff4747]"
            >
              <svg
                className="h-[15px] w-[15px] sm:h-[17px] sm:w-[17px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 7h12l1 13H5L6 7z" />
                <path d="M9 10a3 3 0 0 0 6 0" />
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0b0e14]/95 backdrop-blur-md px-6 py-5">
            <ul className="flex flex-col gap-4">
              {LEFT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-xs font-medium uppercase tracking-[0.16em] text-zinc-200 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="block text-xs font-medium uppercase tracking-[0.16em] text-zinc-200 hover:text-white"
                >
                  CONTACT
                </Link>
              </li>
              <li className="pt-2 border-t border-white/10">
                <Link
                  href="#shop"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white"
                >
                  <span>SHOP NOW</span>
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-[2px] bg-gradient-to-br from-white via-sky-200 to-sky-400 text-[#0c1626]">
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
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}

