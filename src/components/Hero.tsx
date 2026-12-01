"use client";

import { useEffect, useRef, useState } from "react";

type Locale = "en" | "id";

const COPY = {
  en: {
    skipToContent: "Skip to main content",
    nav: [
      { label: "Collections", href: "#collections" },
      { label: "Gold Price", href: "#gold-price" },
      { label: "Lock Order", href: "#lock-order" },
      { label: "Boutiques", href: "#boutiques" },
    ],
    appointment: "Private Viewing",
    eyebrow: "Fine Gold & High Jewelry Maison",
    headlineItalic: "Timeless",
    headlineRest: "Radiance,",
    headlineLine2: "Crafted in Pure Gold.",
    subtitle:
      "Curated fine jewelry and certified 24K bullion. Review transparent daily rates online, secure your piece with Guest Lock Order, and experience it privately in our boutique.",
    primaryCta: "Explore Collections",
    secondaryCta: "Guest Lock Order",
    pillars: [
      {
        label: "Daily Gold Rate · 24K",
        value: "Rp 1.545.000 / gr",
        meta: "Updated today · 09:00 WIB",
        live: true,
      },
      {
        label: "Guest Lock Order",
        value: "Reserve Online, Try In Boutique",
        meta: "Quick Lock 3h · Extended 24h",
        live: false,
      },
      {
        label: "Certified Purity",
        value: "Transparent Assay & Official Certificate",
        meta: "Guaranteed Buyback Policy",
        live: false,
      },
    ],
    pauseMotion: "Pause motion",
    playMotion: "Play motion",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
  },
  id: {
    skipToContent: "Lewati ke konten utama",
    nav: [
      { label: "Koleksi", href: "#collections" },
      { label: "Harga Emas", href: "#gold-price" },
      { label: "Lock Order", href: "#lock-order" },
      { label: "Lokasi Butik", href: "#boutiques" },
    ],
    appointment: "Jadwal Butik",
    eyebrow: "Maison Perhiasan & Emas Murni",
    headlineItalic: "Kilau",
    headlineRest: "Abadi,",
    headlineLine2: "Ditempa dalam Emas Murni.",
    subtitle:
      "Koleksi perhiasan pilihan dan logam mulia bersertifikat. Pantau kurs emas harian secara transparan, kunci stok dengan Guest Lock Order, dan coba langsung di butik kami.",
    primaryCta: "Jelajahi Koleksi",
    secondaryCta: "Guest Lock Order",
    pillars: [
      {
        label: "Harga Emas Harian · 24K",
        value: "Rp 1.545.000 / gr",
        meta: "Diperbarui hari ini · 09:00 WIB",
        live: true,
      },
      {
        label: "Guest Lock Order",
        value: "Kunci Online, Coba di Butik",
        meta: "Quick Lock 3 Jam · Extended 24 Jam",
        live: false,
      },
      {
        label: "Keaslian Terjamin",
        value: "Uji Kadar Transparan & Surat Resmi",
        meta: "Jaminan Buyback Terpercaya",
        live: false,
      },
    ],
    pauseMotion: "Jeda video",
    playMotion: "Putar video",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
  },
} as const;

export function Hero() {
  const [locale, setLocale] = useState<Locale>("en");
  const [isPaused, setIsPaused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const t = COPY[locale];

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const video = videoRef.current;

    const syncMotionPreference = () => {
      if (mediaQuery.matches) {
        video?.pause();
        setIsPaused(true);
      }
    };

    syncMotionPreference();
    mediaQuery.addEventListener("change", syncMotionPreference);
    return () => mediaQuery.removeEventListener("change", syncMotionPreference);
  }, []);

  const toggleVideoPlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <div className="relative isolate flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-[#f8f5ef] text-[#151311]">
      {/* Background Video Layer */}
      <video
        ref={videoRef}
        className="pointer-events-none absolute inset-0 -z-30 h-full w-full scale-[1.02] object-cover object-center"
        src="/assets/bg-hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      {/* Warm Champagne Silk Tint + Editorial Contrast Veil */}
      <div
        className="hero-champagne-tint pointer-events-none absolute inset-0 -z-20"
        aria-hidden="true"
      />
      <div
        className="hero-silk-veil pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />

      {/* Subtle Architectural Hairline Frame */}
      <div
        className="pointer-events-none absolute inset-4 -z-10 hidden border border-[#151311]/[0.06] sm:block lg:inset-6"
        aria-hidden="true"
      />

      {/* Top Navigation */}
      <header className="relative z-20 w-full border-b border-[#151311]/10 bg-[#faf7f2]/45 backdrop-blur-md">
        <a
          href="#hero-heading"
          className="visually-hidden fixed top-4 left-4 z-50 bg-[#151311] px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#faf7f2] uppercase"
        >
          {t.skipToContent}
        </a>

        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Primary Nav (Desktop Left) */}
          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            <ul className="flex items-center gap-7">
              {t.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group relative inline-flex min-h-10 items-center text-[11px] font-medium tracking-[0.18em] text-[#151311]/85 uppercase transition-colors hover:text-[#7a5926]"
                  >
                    {item.label}
                    <span
                      className="absolute right-0 bottom-2 left-0 h-px origin-left scale-x-0 bg-[#9a7438] transition-transform duration-300 group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-hero-nav"
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#151311]/15 bg-[#faf7f2]/60 text-[#151311] transition-colors hover:border-[#7a5926] lg:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              {mobileMenuOpen ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>

          {/* Centered Brand Wordmark */}
          <a
            href="#"
            className="group flex flex-col items-center text-center"
            aria-label="Sinar Fajar Gold Home"
          >
            <span className="flex items-center gap-2 font-serif text-xl font-medium tracking-[0.22em] text-[#151311] uppercase sm:text-2xl">
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5 text-[#9a7438] transition-transform duration-500 group-hover:rotate-45"
                fill="currentColor"
              >
                <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
              </svg>
              Sinar Fajar
            </span>
            <span className="mt-0.5 text-[9px] font-medium tracking-[0.42em] text-[#7a5926] uppercase">
              Gold
            </span>
          </a>

          {/* Right Controls: Language Toggle & Private Viewing */}
          <div className="flex items-center gap-3 sm:gap-5">
            <div
              className="inline-flex items-center rounded-full border border-[#151311]/15 bg-[#faf7f2]/65 p-0.5 text-[10px] font-medium tracking-[0.16em]"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`min-h-8 min-w-8 rounded-full px-2.5 transition-colors ${
                  locale === "en"
                    ? "bg-[#151311] text-[#faf7f2]"
                    : "text-[#151311]/75 hover:text-[#151311]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLocale("id")}
                aria-pressed={locale === "id"}
                className={`min-h-8 min-w-8 rounded-full px-2.5 transition-colors ${
                  locale === "id"
                    ? "bg-[#151311] text-[#faf7f2]"
                    : "text-[#151311]/75 hover:text-[#151311]"
                }`}
              >
                ID
              </button>
            </div>

            <a
              href="#appointment"
              className="hidden min-h-10 items-center border border-[#151311]/25 bg-[#faf7f2]/60 px-5 text-[11px] font-medium tracking-[0.18em] text-[#151311] uppercase transition-all hover:border-[#151311] hover:bg-[#151311] hover:text-[#faf7f2] sm:inline-flex"
            >
              {t.appointment}
            </a>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <nav
            id="mobile-hero-nav"
            aria-label="Mobile"
            className="border-t border-[#151311]/10 bg-[#faf7f2]/92 px-6 py-5 backdrop-blur-lg lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {t.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-11 items-center text-xs font-medium tracking-[0.2em] text-[#151311] uppercase hover:text-[#7a5926]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#appointment"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-center justify-center border border-[#151311] bg-[#151311] px-5 text-xs font-medium tracking-[0.18em] text-[#faf7f2] uppercase"
                >
                  {t.appointment}
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      {/* Hero Centerpiece */}
      <main className="relative z-10 mx-auto flex w-full max-w-[1100px] flex-1 flex-col items-center justify-center px-6 py-14 text-center sm:px-10 sm:py-20">
        {/* Eyebrow */}
        <div className="hero-reveal flex items-center gap-4">
          <span className="h-px w-8 bg-[#9a7438] sm:w-12" aria-hidden="true" />
          <p className="text-[11px] font-medium tracking-[0.3em] text-[#7a5926] uppercase sm:text-xs">
            {t.eyebrow}
          </p>
          <span className="h-px w-8 bg-[#9a7438] sm:w-12" aria-hidden="true" />
        </div>

        {/* Main Display Headline */}
        <h1
          id="hero-heading"
          tabIndex={-1}
          className="hero-reveal hero-reveal-delay-1 mt-6 font-serif text-[clamp(3rem,7.2vw,6.15rem)] leading-[1.03] font-normal tracking-[-0.015em] text-[#151311] outline-none"
        >
          <span className="block">
            <em className="font-light text-[#7a5926] italic">
              {t.headlineItalic}
            </em>{" "}
            {t.headlineRest}
          </span>
          <span className="mt-1 block font-light">{t.headlineLine2}</span>
        </h1>

        {/* Editorial Subtitle */}
        <p className="hero-reveal hero-reveal-delay-2 mt-7 max-w-[54ch] text-sm leading-relaxed font-normal text-[#38322c] sm:text-base sm:leading-[1.75]">
          {t.subtitle}
        </p>

        {/* Action Buttons */}
        <div className="hero-reveal hero-reveal-delay-3 mt-10 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row sm:gap-5">
          <a
            href="#collections"
            className="group inline-flex min-h-13 w-full items-center justify-center gap-3 bg-[#151311] px-9 text-xs font-medium tracking-[0.2em] text-[#faf7f2] uppercase shadow-[0_14px_34px_-14px_rgba(21,19,17,0.55)] transition-all duration-300 hover:bg-[#2a241e] sm:w-auto"
          >
            <span>{t.primaryCta}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="h-4 w-4 text-[#d8ba84] transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 10h12m-4.5-4.5L16 10l-4.5 4.5"
              />
            </svg>
          </a>

          <a
            href="#lock-order"
            className="inline-flex min-h-13 w-full items-center justify-center gap-2.5 border border-[#151311]/28 bg-[#faf7f2]/65 px-9 text-xs font-medium tracking-[0.2em] text-[#151311] uppercase backdrop-blur-md transition-all duration-300 hover:border-[#7a5926] hover:bg-[#faf7f2]/90 hover:text-[#7a5926] sm:w-auto"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              className="h-3.5 w-3.5 text-[#7a5926]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <rect x="4" y="9" width="12" height="8" rx="1.5" />
              <path d="M7 9V6.5a3 3 0 016 0V9" strokeLinecap="round" />
            </svg>
            <span>{t.secondaryCta}</span>
          </a>
        </div>
      </main>

      {/* Bottom Maison Highlights Strip */}
      <div className="relative z-10 w-full border-t border-[#151311]/12 bg-[#faf7f2]/55 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-6 py-5 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14">
          <dl className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-8">
            {t.pillars.map((pillar, index) => (
              <div
                key={pillar.label}
                className={`flex flex-col text-left ${
                  index > 0 ? "sm:border-l sm:border-[#151311]/12 sm:pl-8" : ""
                }`}
              >
                <dt className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-[#7a5926] uppercase">
                  {pillar.live && (
                    <span
                      className="inline-block h-1.5 w-1.5 rounded-full bg-[#9a7438]"
                      aria-hidden="true"
                    />
                  )}
                  {pillar.label}
                </dt>
                <dd className="mt-1 font-serif text-lg font-medium tracking-[0.01em] text-[#151311] sm:text-xl">
                  {pillar.value}
                </dd>
                <dd className="mt-0.5 text-[11px] text-[#38322c]/85">
                  {pillar.meta}
                </dd>
              </div>
            ))}
          </dl>

          {/* Accessible Background Video Motion Toggle */}
          <div className="flex items-center justify-end lg:pl-6">
            <button
              type="button"
              onClick={toggleVideoPlayback}
              aria-pressed={isPaused}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#151311]/18 bg-[#faf7f2]/75 px-4 text-[10px] font-medium tracking-[0.18em] text-[#151311]/85 uppercase transition-colors hover:border-[#7a5926] hover:text-[#7a5926]"
            >
              {isPaused ? (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="h-3 w-3"
                  fill="currentColor"
                >
                  <path d="M4.5 3.2L12.5 8l-8 4.8V3.2z" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="h-3 w-3"
                  fill="currentColor"
                >
                  <path d="M4.5 3h2.5v10H4.5V3zm4.5 0h2.5v10H9V3z" />
                </svg>
              )}
              <span>{isPaused ? t.playMotion : t.pauseMotion}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
