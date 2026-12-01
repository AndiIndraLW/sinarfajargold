"use client";

import Image from "next/image";
import { type CSSProperties, type PointerEvent, useEffect, useRef, useState } from "react";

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
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
  },
} as const;

type JewelryPieceProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  auraClass: string;
  cursorShadowClass: string;
  shadowClass: string;
  floatClass: string;
  revealClass: string;
  imageWidthClass: string;
  wrapperClass: string;
  onCanvasZoom: (clientX: number, clientY: number) => void;
  onCanvasZoomEnd: () => void;
};

function JewelryPiece({
  src,
  alt,
  width,
  height,
  sizes,
  auraClass,
  cursorShadowClass,
  shadowClass,
  floatClass,
  revealClass,
  imageWidthClass,
  wrapperClass,
  onCanvasZoom,
  onCanvasZoomEnd,
}: JewelryPieceProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    onCanvasZoom(event.clientX, event.clientY);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;
    const nx = (px / 100) * 2 - 1;
    const ny = (py / 100) * 2 - 1;
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));
    const dist = Math.min(1, Math.hypot(clampedX, clampedY));

    el.style.setProperty("--px", `${px.toFixed(2)}%`);
    el.style.setProperty("--py", `${py.toFixed(2)}%`);
    el.style.setProperty("--mx", clampedX.toFixed(3));
    el.style.setProperty("--my", clampedY.toFixed(3));
    el.style.setProperty("--mdist", dist.toFixed(3));

    onCanvasZoom(event.clientX, event.clientY);
  };

  const handlePointerLeave = () => {
    const el = containerRef.current;
    if (!el) return;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
    el.style.setProperty("--mdist", "0");
    onCanvasZoomEnd();
  };

  return (
    <div className={`${revealClass} ${wrapperClass}`}>
      <div
        ref={containerRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          {
            "--px": "50%",
            "--py": "50%",
            "--mx": 0,
            "--my": 0,
            "--mdist": 0,
          } as CSSProperties
        }
        className={`${floatClass} group relative isolate flex aspect-square w-full cursor-pointer items-center justify-center`}
      >
        <span className={`gem-aura ${auraClass}`} aria-hidden="true" />
        <span
          className={`gem-cursor-shadow ${cursorShadowClass}`}
          aria-hidden="true"
        />
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority
          sizes={sizes}
          className={`jewelry-shadow ${shadowClass} ${imageWidthClass} h-auto object-contain`}
        />
      </div>
    </div>
  );
}

export function Hero() {
  const [locale, setLocale] = useState<Locale>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const t = COPY[locale];

  const handleCanvasZoom = (clientX: number, clientY: number) => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;
    const rect = hero.getBoundingClientRect();
    const zoomScale = 1.14;
    const dx = clientX - (rect.left + rect.width / 2);
    const dy = clientY - (rect.top + rect.height / 2);
    const tx = -dx * (zoomScale - 1);
    const ty = -dy * (zoomScale - 1);

    canvas.style.setProperty("--zx", `${tx.toFixed(2)}px`);
    canvas.style.setProperty("--zy", `${ty.toFixed(2)}px`);
    canvas.style.setProperty("--zscale", String(zoomScale));
  };

  const handleCanvasZoomEnd = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.style.setProperty("--zx", "0px");
    canvas.style.setProperty("--zy", "0px");
    canvas.style.setProperty("--zscale", "1");
  };

  const handleHeroPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    el.style.setProperty("--hx", Math.max(-1, Math.min(1, nx)).toFixed(3));
    el.style.setProperty("--hy", Math.max(-1, Math.min(1, ny)).toFixed(3));
  };

  const handleHeroPointerLeave = () => {
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty("--hx", "0");
    el.style.setProperty("--hy", "0");
    handleCanvasZoomEnd();
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const video = videoRef.current;

    const syncMotionPreference = () => {
      if (mediaQuery.matches) {
        video?.pause();
      } else {
        video?.play().catch(() => {});
      }
    };

    syncMotionPreference();
    mediaQuery.addEventListener("change", syncMotionPreference);
    return () => mediaQuery.removeEventListener("change", syncMotionPreference);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <div
      ref={heroRef}
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      style={{ "--hx": 0, "--hy": 0 } as CSSProperties}
      className="relative isolate min-h-dvh w-full overflow-hidden bg-[#F9EDE6] text-[#2A1112]"
    >
      {/* Top Navigation (anchored above zoomable canvas) */}
      <header className="absolute top-0 right-0 left-0 z-20 w-full bg-transparent">
        <a
          href="#hero-heading"
          className="visually-hidden fixed top-4 left-4 z-50 bg-[#A61519] px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F9EDE6] uppercase"
        >
          {t.skipToContent}
        </a>

        <div className="mx-auto grid h-24 max-w-[1400px] grid-cols-3 items-center px-6 sm:px-10 lg:px-14">
          {/* Left: Minimal 2-Line Morphing Burger Menu Trigger */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="hero-nav-drawer"
              aria-label={menuOpen ? t.closeMenu : t.openMenu}
              className="group relative inline-flex min-h-11 min-w-11 items-center justify-center text-[#A61519] transition-colors hover:text-[#BC2527]"
            >
              <span className="relative flex h-4 w-6 flex-col justify-center">
                <span
                  aria-hidden="true"
                  className={`drawer-ease absolute left-0 h-[1.5px] w-6 rounded-full bg-current transition-transform duration-500 ${
                    menuOpen
                      ? "translate-y-0 rotate-45"
                      : "-translate-y-[3.5px] rotate-0 group-hover:w-5"
                  }`}
                />
                <span
                  aria-hidden="true"
                  className={`drawer-ease absolute left-0 h-[1.5px] w-6 rounded-full bg-current transition-transform duration-500 ${
                    menuOpen
                      ? "translate-y-0 -rotate-45"
                      : "translate-y-[3.5px] rotate-0"
                  }`}
                />
              </span>
            </button>
          </div>

          {/* Center: Brand Logo */}
          <a
            href="#"
            className="flex items-center justify-self-center overflow-hidden"
            aria-label="Sinar Fajar Gold Home"
          >
            <Image
              src="/assets/logo2.png"
              alt="Sinar Fajar Gold"
              width={2000}
              height={1414}
              priority
              className="-my-6 h-28 w-auto object-contain sm:-my-7 sm:h-32"
            />
          </a>

          {/* Right Controls: Language Toggle & Private Viewing */}
          <div className="flex items-center justify-end gap-3 sm:gap-5">
            <div
              className="inline-flex items-center rounded-full border border-[#E8C3B2] bg-[#F9EDE6]/75 p-0.5 text-[10px] font-medium tracking-[0.16em]"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`min-h-8 min-w-8 rounded-full px-2.5 transition-colors ${
                  locale === "en"
                    ? "bg-[#A61519] text-[#F9EDE6]"
                    : "text-[#A61519]/75 hover:text-[#A61519]"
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
                    ? "bg-[#A61519] text-[#F9EDE6]"
                    : "text-[#A61519]/75 hover:text-[#A61519]"
                }`}
              >
                ID
              </button>
            </div>

            <a
              href="#appointment"
              className="hidden min-h-10 items-center border border-[#A61519]/35 bg-[#F9EDE6]/65 px-5 text-[11px] font-medium tracking-[0.18em] text-[#A61519] uppercase transition-all hover:border-[#A61519] hover:bg-[#A61519] hover:text-[#F9EDE6] sm:inline-flex"
            >
              {t.appointment}
            </a>
          </div>
        </div>
      </header>

      {/* Slide-Over Navigation Drawer */}
      <div
        className={`fixed inset-0 z-40 flex transition-visibility ${
          menuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!menuOpen}
      >
        {/* Soft Fading Backdrop */}
        <div
          className={`drawer-ease fixed inset-0 bg-[#2A1112]/28 backdrop-blur-xs transition-opacity duration-500 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />

        {/* Sliding Velvet-Ivory Panel */}
        <nav
          id="hero-nav-drawer"
          aria-label="Primary"
          inert={!menuOpen}
          className={`drawer-ease relative z-10 flex h-full w-full max-w-sm flex-col justify-between border-r border-[#E8C3B2]/80 bg-[#F9EDE6]/96 px-8 py-7 shadow-[24px_0_60px_-20px_rgba(166,21,25,0.22)] backdrop-blur-xl transition-transform duration-500 sm:px-10 ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div
            className={`drawer-ease flex items-center justify-between transition-all duration-500 ${
              menuOpen
                ? "translate-y-0 opacity-100 delay-100"
                : "-translate-y-2 opacity-0 delay-0"
            }`}
          >
            <Image
              src="/assets/logo2.png"
              alt="Sinar Fajar Gold"
              width={2000}
              height={1414}
              className="-my-5 h-22 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={t.closeMenu}
              className="group inline-flex min-h-11 min-w-11 items-center justify-center text-[#A61519] transition-all duration-300 hover:rotate-90 hover:text-[#BC2527]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path strokeLinecap="round" d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </div>

          <ul className="my-auto flex flex-col gap-5 py-10">
            {t.nav.map((item, idx) => (
              <li
                key={item.href}
                style={{
                  transitionDelay: menuOpen ? `${130 + idx * 70}ms` : "0ms",
                }}
                className={`drawer-ease transition-all duration-500 ${
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
              >
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-baseline gap-4 py-1 text-[#2A1112] transition-all duration-300 hover:translate-x-1.5 hover:text-[#A61519]"
                >
                  <span className="text-[10px] font-medium tracking-[0.2em] text-[#BC2527] transition-colors group-hover:text-[#A61519]">
                    0{idx + 1}
                  </span>
                  <span className="relative font-serif text-3xl font-normal tracking-[0.02em]">
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="drawer-ease absolute right-0 -bottom-0.5 left-0 h-px origin-left scale-x-0 bg-[#E8C3B2] transition-transform duration-400 group-hover:scale-x-100"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div
            style={{
              transitionDelay: menuOpen ? "400ms" : "0ms",
            }}
            className={`drawer-ease border-t border-[#E8C3B2] pt-6 transition-all duration-500 ${
              menuOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-4 opacity-0"
            }`}
          >
            <a
              href="#appointment"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-12 w-full items-center justify-center bg-[#A61519] px-6 text-xs font-medium tracking-[0.2em] text-[#F9EDE6] uppercase transition-colors duration-300 hover:bg-[#BC2527]"
            >
              {t.appointment}
            </a>
          </div>
        </nav>
      </div>

      {/* Unified Zoomable Canvas (Background Video + Jewelry Showcase) */}
      <div
        ref={canvasRef}
        style={
          {
            "--zx": "0px",
            "--zy": "0px",
            "--zscale": 1,
          } as CSSProperties
        }
        className="hero-canvas relative isolate flex min-h-dvh w-full flex-col pt-24"
      >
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

        {/* Champagne Beige & Rose Gold Silk Tint + Warm Ivory Veil */}
        <div
          className="hero-champagne-tint pointer-events-none absolute inset-0 -z-20"
          aria-hidden="true"
        />
        <div
          className="hero-silk-veil pointer-events-none absolute inset-0 -z-10"
          aria-hidden="true"
        />

        {/* Hero Jewelry Showcase */}
        <main className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 items-center justify-center px-6 py-8 sm:px-10 lg:px-14">
        {/* SVG Filters for Organic, Irregular, Powdery/Dirty Shadow Clouds */}
        <svg
          className="pointer-events-none absolute h-0 w-0"
          aria-hidden="true"
        >
          <defs>
            <filter
              id="gem-dirty-red"
              x="-40%"
              y="-40%"
              width="180%"
              height="180%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.017"
                numOctaves="3"
                seed="7"
                result="warp"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="warp"
                scale="74"
                xChannelSelector="R"
                yChannelSelector="G"
                result="distorted"
              />
              <feGaussianBlur
                in="distorted"
                stdDeviation="22"
                result="softened"
              />
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.62"
                numOctaves="2"
                seed="11"
                result="grain"
              />
              <feColorMatrix
                in="grain"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.36 0"
                result="grainAlpha"
              />
              <feComposite in="softened" in2="grainAlpha" operator="out" />
            </filter>

            <filter
              id="gem-dirty-green"
              x="-40%"
              y="-40%"
              width="180%"
              height="180%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015"
                numOctaves="3"
                seed="23"
                result="warp"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="warp"
                scale="78"
                xChannelSelector="G"
                yChannelSelector="B"
                result="distorted"
              />
              <feGaussianBlur
                in="distorted"
                stdDeviation="22"
                result="softened"
              />
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.58"
                numOctaves="2"
                seed="29"
                result="grain"
              />
              <feColorMatrix
                in="grain"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.36 0"
                result="grainAlpha"
              />
              <feComposite in="softened" in2="grainAlpha" operator="out" />
            </filter>

            <filter
              id="gem-dirty-white"
              x="-40%"
              y="-40%"
              width="180%"
              height="180%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.018"
                numOctaves="3"
                seed="47"
                result="warp"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="warp"
                scale="70"
                xChannelSelector="R"
                yChannelSelector="B"
                result="distorted"
              />
              <feGaussianBlur
                in="distorted"
                stdDeviation="20"
                result="softened"
              />
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.55"
                numOctaves="2"
                seed="53"
                result="grain"
              />
              <feColorMatrix
                in="grain"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.28 0"
                result="grainAlpha"
              />
              <feComposite in="softened" in2="grainAlpha" operator="out" />
            </filter>
            <filter
              id="gem-cursor-dirty"
              x="-45%"
              y="-45%"
              width="190%"
              height="190%"
              colorInterpolationFilters="sRGB"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.022"
                numOctaves="4"
                seed="89"
                result="warp"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="warp"
                scale="86"
                xChannelSelector="R"
                yChannelSelector="G"
                result="distorted"
              />
              <feGaussianBlur
                in="distorted"
                stdDeviation="13"
                result="softened"
              />
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.45"
                numOctaves="3"
                seed="97"
                result="grain"
              />
              <feColorMatrix
                in="grain"
                type="matrix"
                values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.52 0"
                result="grainAlpha"
              />
              <feComposite in="softened" in2="grainAlpha" operator="out" />
            </filter>
          </defs>
        </svg>

        <h1 id="hero-heading" tabIndex={-1} className="visually-hidden">
          Sinar Fajar Gold Fine Jewelry Collection
        </h1>

        <div className="hero-parallax grid w-full grid-cols-1 items-center justify-items-center gap-8 sm:grid-cols-3 sm:gap-6 lg:gap-10">
          {/* Left: Ruby & Diamond Earrings (Red Dirty Aura + Cursor Shadow) */}
          <JewelryPiece
            src="/assets/earrings.webp"
            alt="Ruby and diamond halo drop earrings"
            width={2000}
            height={2000}
            sizes="(max-width: 640px) 80vw, 30vw"
            auraClass="gem-aura-red"
            cursorShadowClass="gem-cursor-red"
            shadowClass="jewelry-shadow-red"
            floatClass="jewelry-float"
            revealClass="hero-reveal"
            imageWidthClass="w-[92%]"
            wrapperClass="flex w-full max-w-[340px] items-center justify-center sm:translate-y-5"
            onCanvasZoom={handleCanvasZoom}
            onCanvasZoomEnd={handleCanvasZoomEnd}
          />

          {/* Center: Emerald & Diamond Pendant Necklace (Green Dirty Aura + Cursor Shadow) */}
          <JewelryPiece
            src="/assets/necklace.png"
            alt="Emerald and diamond halo pendant necklace"
            width={2200}
            height={2200}
            sizes="(max-width: 640px) 85vw, 34vw"
            auraClass="gem-aura-green"
            cursorShadowClass="gem-cursor-green"
            shadowClass="jewelry-shadow-green"
            floatClass="jewelry-float-slow"
            revealClass="hero-reveal hero-reveal-delay-1"
            imageWidthClass="w-[96%]"
            wrapperClass="flex w-full max-w-[380px] items-center justify-center sm:-translate-y-5"
            onCanvasZoom={handleCanvasZoom}
            onCanvasZoomEnd={handleCanvasZoomEnd}
          />

          {/* Right: Diamond Solitaire Ring (White Dirty Aura + Cursor Shadow) */}
          <JewelryPiece
            src="/assets/ring.png"
            alt="Diamond solitaire pavé ring"
            width={713}
            height={580}
            sizes="(max-width: 640px) 70vw, 24vw"
            auraClass="gem-aura-white"
            cursorShadowClass="gem-cursor-white"
            shadowClass="jewelry-shadow-white"
            floatClass="jewelry-float-delayed"
            revealClass="hero-reveal hero-reveal-delay-2"
            imageWidthClass="w-[66%]"
            wrapperClass="flex w-full max-w-[340px] items-center justify-center sm:translate-y-5"
            onCanvasZoom={handleCanvasZoom}
            onCanvasZoomEnd={handleCanvasZoomEnd}
          />
        </div>
      </main>
      </div>
    </div>
  );
}
