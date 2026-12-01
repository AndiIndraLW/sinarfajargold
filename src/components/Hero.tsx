"use client";

import Image from "next/image";
import {
  type CSSProperties,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  JEWELRY_PRODUCTS,
  type JewelryProduct,
  type Locale,
  type ProductId,
} from "@/data/products";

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
    backToCollection: "Back to Collection",
    indicativePrice: "Indicative Price",
    lockOrder: "Lock Order",
    exploreHintDesktop: "Select a piece to inspect details",
    exploreHintMobile: "Tap a piece to inspect",
    inspectPrefix: "Inspect",
    scrollForGallery: "Editorial Gallery",
    galleryEyebrow: "Editorial Lookbook",
    galleryHeading: "Worn & Close-Up Details",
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
    backToCollection: "Kembali ke Koleksi",
    indicativePrice: "Estimasi Harga",
    lockOrder: "Lock Order",
    exploreHintDesktop: "Pilih perhiasan untuk melihat detail",
    exploreHintMobile: "Sentuh perhiasan untuk melihat detail",
    inspectPrefix: "Lihat detail",
    scrollForGallery: "Galeri Editorial",
    galleryEyebrow: "Lookbook Editorial",
    galleryHeading: "Detail & Tampilan Dikenakan",
  },
} as const;

type FocusTransform = {
  dx: number;
  dy: number;
  scale: number;
};

type JewelryPieceProps = {
  product: JewelryProduct;
  locale: Locale;
  inspectPrefix: string;
  isSelected: boolean;
  isDismissed: boolean;
  focusTransform: FocusTransform | null;
  slotRef: (el: HTMLDivElement | null) => void;
  onSelect: (id: ProductId) => void;
  onCanvasZoom: (clientX: number, clientY: number) => void;
  onCanvasZoomEnd: () => void;
};

function JewelryPiece({
  product,
  locale,
  inspectPrefix,
  isSelected,
  isDismissed,
  focusTransform,
  slotRef,
  onSelect,
  onCanvasZoom,
  onCanvasZoomEnd,
}: JewelryPieceProps) {
  const containerRef = useRef<HTMLButtonElement>(null);
  const localized = product.copy[locale];

  const handlePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    if (isSelected || isDismissed) return;
    onCanvasZoom(event.clientX, event.clientY);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    const el = containerRef.current;
    if (!el || isDismissed) return;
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

    if (!isSelected) {
      onCanvasZoom(event.clientX, event.clientY);
    }
  };

  const handlePointerLeave = () => {
    const el = containerRef.current;
    if (!el) return;
    el.style.setProperty("--mx", "0");
    el.style.setProperty("--my", "0");
    el.style.setProperty("--mdist", "0");
    if (!isSelected && !isDismissed) {
      onCanvasZoomEnd();
    }
  };

  let moverStyle: CSSProperties | undefined;
  if (isSelected && focusTransform) {
    moverStyle = {
      transform: `translate3d(${focusTransform.dx.toFixed(2)}px, ${focusTransform.dy.toFixed(2)}px, 0) scale(${focusTransform.scale})`,
      opacity: 1,
      filter: "blur(0px)",
    };
  } else if (isDismissed) {
    moverStyle = {
      transform: `translate3d(${product.exitDrift.x}px, ${product.exitDrift.y}px, 0) scale(0.76)`,
      opacity: 0,
      filter: "blur(8px)",
    };
  }

  return (
    <div
      ref={slotRef}
      inert={isDismissed}
      aria-hidden={isDismissed}
      className={`${product.revealClass} ${product.wrapperClass} ${
        isSelected ? "relative z-30" : "relative z-10"
      }`}
    >
      <div
        style={moverStyle}
        className={`piece-stage-mover w-full ${
          isSelected || isDismissed ? "" : product.restingOffsetClass
        } ${isDismissed ? "pointer-events-none" : ""}`}
      >
        <button
          ref={containerRef}
          type="button"
          onClick={() => {
            if (!isSelected && !isDismissed) {
              onSelect(product.id);
            }
          }}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          aria-label={`${inspectPrefix} ${localized.name}`}
          aria-pressed={isSelected}
          style={
            {
              "--px": "50%",
              "--py": "50%",
              "--mx": 0,
              "--my": 0,
              "--mdist": 0,
            } as CSSProperties
          }
          className={`${product.floatClass} ${
            isSelected ? "is-selected cursor-default" : "cursor-pointer"
          } group relative isolate flex aspect-square w-full items-center justify-center rounded-full border-0 bg-transparent p-0 focus-visible:outline-offset-8`}
        >
          <span
            className={`gem-aura ${product.auraClass}`}
            aria-hidden="true"
          />
          <span
            className={`gem-cursor-shadow ${product.cursorShadowClass}`}
            aria-hidden="true"
          />
          <Image
            src={product.src}
            alt={product.alt}
            width={product.width}
            height={product.height}
            priority
            sizes={product.sizes}
            className={`jewelry-shadow ${product.shadowClass} ${product.imageWidthClass} h-auto select-none object-contain`}
            draggable={false}
          />
        </button>
      </div>
    </div>
  );
}

export function Hero() {
  const [locale, setLocale] = useState<Locale>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<ProductId | null>(null);
  const [displayedId, setDisplayedId] = useState<ProductId>("necklace");
  const [focusTransform, setFocusTransform] = useState<FocusTransform | null>(
    null,
  );
  const [detailScrollProgress, setDetailScrollProgress] = useState(0);

  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const detailScrollRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<Record<ProductId, HTMLDivElement | null>>({
    earrings: null,
    necklace: null,
    ring: null,
  });

  const t = COPY[locale];
  const isDetailOpen = selectedId !== null;
  const activeProduct =
    JEWELRY_PRODUCTS.find((p) => p.id === (selectedId ?? displayedId)) ??
    JEWELRY_PRODUCTS[0];
  const activeCopy = activeProduct.copy[locale];

  const computeFocusTransform = useCallback(
    (id: ProductId): FocusTransform | null => {
      const slot = slotRefs.current[id];
      const stage = stageRef.current;
      const main = mainRef.current;
      const product = JEWELRY_PRODUCTS.find((p) => p.id === id);
      if (!slot || !stage || !main || !product) return null;

      const vw = window.innerWidth;
      const isDesktop = vw >= 1024;
      const isMobile = vw < 640;

      const slotCenterX = slot.offsetLeft + slot.offsetWidth / 2;
      const slotCenterY = slot.offsetTop + slot.offsetHeight / 2;

      const targetX = stage.clientWidth / 2;
      const targetY = isDesktop
        ? stage.clientHeight / 2
        : main.clientHeight * (isMobile ? 0.27 : 0.28) - stage.offsetTop;

      const scale = isDesktop
        ? product.focusScale.desktop
        : isMobile
          ? product.focusScale.mobile
          : 1.08;

      return {
        dx: targetX - slotCenterX,
        dy: targetY - slotCenterY,
        scale,
      };
    },
    [],
  );

  const selectProduct = useCallback(
    (id: ProductId) => {
      const nextTransform = computeFocusTransform(id);
      setDisplayedId(id);
      setFocusTransform(nextTransform);
      setSelectedId(id);
      setDetailScrollProgress(0);
      if (detailScrollRef.current) {
        detailScrollRef.current.scrollTop = 0;
      }

      const canvas = canvasRef.current;
      if (canvas) {
        canvas.style.setProperty("--zx", "0px");
        canvas.style.setProperty("--zy", "0px");
        canvas.style.setProperty("--zscale", "1.06");
      }
      const hero = heroRef.current;
      if (hero) {
        hero.style.setProperty("--hx", "0");
        hero.style.setProperty("--hy", "0");
      }
    },
    [computeFocusTransform],
  );

  const closeDetail = useCallback(() => {
    setSelectedId(null);
    setFocusTransform(null);
    setDetailScrollProgress(0);
    if (detailScrollRef.current) {
      detailScrollRef.current.scrollTop = 0;
    }
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.setProperty("--zx", "0px");
      canvas.style.setProperty("--zy", "0px");
      canvas.style.setProperty("--zscale", "1");
    }
  }, []);

  const handleDetailScroll = useCallback(() => {
    const el = detailScrollRef.current;
    if (!el) return;
    const progress = Math.max(0, Math.min(1, el.scrollTop / 280));
    setDetailScrollProgress(progress);
  }, []);

  const scrollToGallery = useCallback(() => {
    galleryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleCanvasZoom = (clientX: number, clientY: number) => {
    if (selectedId !== null) return;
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
    if (selectedId !== null) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.style.setProperty("--zx", "0px");
    canvas.style.setProperty("--zy", "0px");
    canvas.style.setProperty("--zscale", "1");
  };

  const handleHeroPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = heroRef.current;
    if (!el || selectedId !== null) return;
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
    if (!selectedId) return;
    const handleResize = () => {
      setFocusTransform(computeFocusTransform(selectedId));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [selectedId, computeFocusTransform]);

  useEffect(() => {
    if (!menuOpen && !selectedId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (menuOpen) {
          setMenuOpen(false);
        } else if (selectedId) {
          closeDetail();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, selectedId, closeDetail]);

  return (
    <div
      ref={heroRef}
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      style={{ "--hx": 0, "--hy": 0 } as CSSProperties}
      className="relative isolate h-dvh w-full overflow-hidden bg-[#F9EDE6] text-[#2A1112]"
    >
      {/* Top Navigation (anchored above zoomable canvas & detail scroll) */}
      <header
        className={`absolute top-0 right-0 left-0 z-30 w-full transition-colors duration-300 ${
          isDetailOpen && detailScrollProgress > 0.12
            ? "border-b border-[#E8C3B2]/60 bg-[#F9EDE6]/88 backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <a
          href="#hero-heading"
          className="visually-hidden fixed top-4 left-4 z-50 bg-[#A61519] px-4 py-2.5 text-xs font-medium tracking-[0.16em] text-[#F9EDE6] uppercase"
        >
          {t.skipToContent}
        </a>

        <div className="mx-auto grid h-[76px] max-w-[1400px] grid-cols-3 items-center px-5 sm:h-24 sm:px-10 lg:px-14">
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

          {/* Center: Brand Logo (returns to full collection when a piece is focused) */}
          <a
            href="#"
            onClick={(event) => {
              if (isDetailOpen) {
                event.preventDefault();
                closeDetail();
              }
            }}
            className="flex items-center justify-self-center overflow-hidden"
            aria-label="Sinar Fajar Gold Home"
          >
            <Image
              src="/assets/logo2.png"
              alt="Sinar Fajar Gold"
              width={2000}
              height={1414}
              priority
              className="-my-5 h-24 w-auto object-contain sm:-my-7 sm:h-32"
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
        className={`fixed inset-0 z-50 flex transition-visibility ${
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
                  onClick={() => {
                    setMenuOpen(false);
                    if (item.href === "#collections" && isDetailOpen) {
                      closeDetail();
                    }
                  }}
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
        className="hero-canvas relative isolate flex h-dvh w-full flex-col pt-[76px] sm:pt-24"
      >
        {/* Background Layers (oversized for inverse-cursor parallax without edge gaps) */}
        <div
          className="hero-bg-parallax pointer-events-none absolute -inset-8 -z-30"
          aria-hidden="true"
        >
          {/* Background Video Layer */}
          <video
            ref={videoRef}
            className="h-full w-full scale-[1.02] object-cover object-center"
            src="/assets/bg-hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />

          {/* Champagne Beige & Rose Gold Silk Tint + Warm Ivory Veil */}
          <div className="hero-champagne-tint absolute inset-0" />
          <div className="hero-silk-veil absolute inset-0" />
          {/* Soft atmospheric spotlight veil when inspecting a single piece */}
          <div
            className={`detail-backdrop-veil absolute inset-0 ${
              isDetailOpen ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        {/* Hero Jewelry Showcase */}
        <main
          ref={mainRef}
          className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 items-center justify-center px-4 pt-1 pb-10 sm:px-10 sm:py-8 lg:px-14"
        >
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

          {/* 3-Piece Stage: centered vertical stack on mobile (red top, green middle, white bottom), 3-column inline row on sm+ */}
          <div
            ref={stageRef}
            className="hero-parallax relative grid w-full grid-cols-1 items-center justify-items-center gap-y-1 sm:grid-cols-3 sm:gap-6 lg:gap-10"
          >
            {JEWELRY_PRODUCTS.map((product) => {
              const isSelected = selectedId === product.id;
              const isDismissed = selectedId !== null && !isSelected;

              return (
                <JewelryPiece
                  key={product.id}
                  product={product}
                  locale={locale}
                  inspectPrefix={t.inspectPrefix}
                  isSelected={isSelected}
                  isDismissed={isDismissed}
                  focusTransform={isSelected ? focusTransform : null}
                  slotRef={(el) => {
                    slotRefs.current[product.id] = el;
                  }}
                  onSelect={selectProduct}
                  onCanvasZoom={handleCanvasZoom}
                  onCanvasZoomEnd={handleCanvasZoomEnd}
                />
              );
            })}
          </div>
        </main>
      </div>

      {/* Subtle Bottom Hint in Showcase Mode */}
      <div
        aria-hidden={isDetailOpen}
        className={`detail-panel-ease pointer-events-none absolute right-0 bottom-5 left-0 z-20 flex justify-center px-4 transition-all duration-500 sm:bottom-7 ${
          isDetailOpen
            ? "translate-y-2 opacity-0"
            : "translate-y-0 opacity-100 delay-200"
        }`}
      >
        <p className="text-[10px] font-medium tracking-[0.26em] text-[#A61519]/70 uppercase">
          <span className="sm:hidden">{t.exploreHintMobile}</span>
          <span className="hidden sm:inline">{t.exploreHintDesktop}</span>
        </p>
      </div>

      {/* Scroll-synced Warm Ivory Veil (dissolves hero stage as user scrolls into gallery) */}
      <div
        aria-hidden="true"
        style={{
          opacity: isDetailOpen ? detailScrollProgress * 0.96 : 0,
        }}
        className="pointer-events-none absolute inset-0 z-10 bg-[#F9EDE6] transition-opacity duration-200"
      />

      {/* Product Detail Overlay (Smooth Editorial Page Transition + Scrollable Gallery) */}
      <section
        ref={detailScrollRef}
        onScroll={handleDetailScroll}
        aria-label={activeCopy.name}
        aria-hidden={!isDetailOpen}
        inert={!isDetailOpen}
        className={`detail-scroll-container absolute inset-x-0 top-[76px] bottom-0 z-20 flex flex-col sm:top-24 ${
          isDetailOpen
            ? "pointer-events-auto overflow-x-clip overflow-y-auto"
            : "pointer-events-none overflow-hidden select-none"
        }`}
      >
        {/* Detail Sub-Header: Back to Collection */}
        <div
          style={{
            transitionDelay: isDetailOpen ? "240ms" : "0ms",
          }}
          className={`detail-panel-ease mx-auto flex w-full max-w-[1400px] shrink-0 items-center justify-between px-5 pt-2 transition-all duration-700 sm:px-10 sm:pt-3 lg:px-14 ${
            isDetailOpen
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-3 opacity-0"
          }`}
        >
          <button
            type="button"
            onClick={closeDetail}
            className="group inline-flex min-h-10 items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] text-[#A61519] uppercase transition-colors hover:text-[#BC2527]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 12H5m0 0l6 6m-6-6l6-6"
              />
            </svg>
            <span>{t.backToCollection}</span>
          </button>
        </div>

        {/* Desktop Editorial Layout: Left Story + Gallery Below | Right Sticky Indicative Price */}
        <div className="mx-auto hidden w-full max-w-[1400px] px-14 lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12 xl:grid-cols-[minmax(0,1fr)_350px]">
          {/* Left Track: Fold 1 Story + Fold 2 Editorial Gallery */}
          <div className="min-w-0">
            {/* Fold 1: Left Editorial Column (keeps center open for zoomed product) */}
            <div className="flex min-h-[calc(100dvh-10.5rem)] flex-col justify-center pb-10">
              <div
                style={{
                  transitionDelay: isDetailOpen ? "320ms" : "0ms",
                }}
                className={`detail-panel-ease max-w-[330px] transition-all duration-700 xl:max-w-[370px] ${
                  isDetailOpen
                    ? "pointer-events-auto translate-x-0 opacity-100"
                    : "pointer-events-none -translate-x-8 opacity-0"
                }`}
              >
                <p className="text-[11px] font-medium tracking-[0.24em] text-[#A61519] uppercase">
                  {activeCopy.category}
                </p>
                <h2 className="mt-3 font-serif text-4xl leading-[1.08] font-normal tracking-[0.01em] text-[#2A1112] xl:text-5xl">
                  {activeCopy.name}
                </h2>
                <p className="mt-3 font-serif text-lg leading-snug text-[#2A1112]/80 italic">
                  {activeCopy.subtitle}
                </p>
                <div
                  aria-hidden="true"
                  className="my-5 h-px w-16 bg-[#A61519]/40"
                />
                <p className="text-sm leading-relaxed text-[#2A1112]/80">
                  {activeCopy.description}
                </p>

                <button
                  type="button"
                  onClick={scrollToGallery}
                  className="group mt-7 inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.24em] text-[#A61519]/85 uppercase transition-colors hover:text-[#A61519]"
                >
                  <span>{t.scrollForGallery}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 5v14m0 0l-5-5m5 5l5-5"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Fold 2: New Section Below — Editorial Gallery on the Left Side */}
            <div
              ref={galleryRef}
              className={`detail-panel-ease scroll-mt-8 border-t border-[#E8C3B2]/80 pt-14 pb-24 transition-opacity duration-700 ${
                isDetailOpen ? "opacity-100" : "opacity-0"
              }`}
            >
              <p className="text-[10px] font-medium tracking-[0.26em] text-[#A61519] uppercase">
                {t.galleryEyebrow}
              </p>
              <h3 className="mt-2 font-serif text-3xl font-normal tracking-[0.01em] text-[#2A1112] xl:text-4xl">
                {t.galleryHeading}
              </h3>

              <div className="mt-10 flex w-full max-w-[820px] flex-col gap-10">
                {activeProduct.gallery.map((item, idx) => (
                  <figure key={item.src} className="group">
                    <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E8C3B2]/75 bg-[#F1E0D4]/45">
                      <Image
                        src={item.src}
                        alt={item.alt[locale]}
                        fill
                        sizes="(min-width: 1024px) 820px, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                    <figcaption className="mt-3 flex items-baseline gap-3 text-[11px] tracking-[0.16em] text-[#2A1112]/65 uppercase">
                      <span className="font-medium text-[#A61519]">
                        0{idx + 1}
                      </span>
                      <span>{item.caption[locale]}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>

          {/* Right Track: Sticky Indicative Price, Specs & Actions */}
          <div className="lg:pt-[min(14dvh,112px)] lg:pb-24">
            <aside
              style={{
                transitionDelay: isDetailOpen ? "400ms" : "0ms",
              }}
              className={`detail-panel-ease sticky top-6 w-full border p-6 transition-all duration-700 ${
                detailScrollProgress > 0.2
                  ? "border-[#E8C3B2]/80 bg-[#F9EDE6]/88 shadow-[0_20px_50px_-28px_rgba(42,17,18,0.2)] backdrop-blur-md"
                  : "border-transparent bg-transparent"
              } ${
                isDetailOpen
                  ? "pointer-events-auto translate-x-0 opacity-100"
                  : "pointer-events-none translate-x-8 opacity-0"
              }`}
            >
              <p className="text-[10px] font-medium tracking-[0.24em] text-[#A61519]/80 uppercase">
                {t.indicativePrice}
              </p>
              <p className="mt-1 font-serif text-3xl font-medium tracking-[0.01em] text-[#2A1112]">
                {activeCopy.price}
              </p>

              <dl className="mt-5 divide-y divide-[#E8C3B2]/90 border-y border-[#E8C3B2]/90 text-xs">
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="tracking-[0.14em] text-[#2A1112]/60 uppercase">
                    {activeCopy.specs.purityLabel}
                  </dt>
                  <dd className="text-right font-medium text-[#2A1112]">
                    {activeCopy.specs.purity}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="tracking-[0.14em] text-[#2A1112]/60 uppercase">
                    {activeCopy.specs.gemstoneLabel}
                  </dt>
                  <dd className="text-right font-medium text-[#2A1112]">
                    {activeCopy.specs.gemstone}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="tracking-[0.14em] text-[#2A1112]/60 uppercase">
                    {activeCopy.specs.weightLabel}
                  </dt>
                  <dd className="text-right font-medium text-[#2A1112]">
                    {activeCopy.specs.weight}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-2.5">
                  <dt className="tracking-[0.14em] text-[#2A1112]/60 uppercase">
                    {activeCopy.specs.referenceLabel}
                  </dt>
                  <dd className="text-right font-medium text-[#2A1112]">
                    {activeCopy.specs.reference}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href="#lock-order"
                  className="flex min-h-12 w-full items-center justify-center bg-[#A61519] px-6 text-[11px] font-medium tracking-[0.22em] text-[#F9EDE6] uppercase transition-colors duration-300 hover:bg-[#BC2527]"
                >
                  {t.lockOrder}
                </a>
                <a
                  href="#appointment"
                  className="flex min-h-11 w-full items-center justify-center border border-[#A61519]/40 bg-[#F9EDE6]/70 px-6 text-[11px] font-medium tracking-[0.2em] text-[#A61519] uppercase transition-all duration-300 hover:border-[#A61519] hover:bg-[#A61519] hover:text-[#F9EDE6]"
                >
                  {t.appointment}
                </a>
              </div>
            </aside>
          </div>
        </div>

        {/* Mobile & Tablet Scrollable Sheet (Sticky Indicative Price + Gallery Below) */}
        <div
          style={{
            transitionDelay: isDetailOpen ? "300ms" : "0ms",
          }}
          className={`detail-panel-ease mt-auto w-full pt-[36dvh] transition-all duration-700 lg:hidden ${
            isDetailOpen
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none translate-y-8 opacity-0"
          }`}
        >
          <div className="mx-auto max-w-2xl border-t border-[#E8C3B2]/90 bg-[#F9EDE6]/95 px-5 pb-12 shadow-[0_-12px_40px_-16px_rgba(42,17,18,0.18)] backdrop-blur-md sm:px-8">
            {/* Sticky Indicative Price Bar on Mobile/Tablet */}
            <div className="sticky top-0 z-20 -mx-5 flex items-center justify-between gap-4 border-b border-[#E8C3B2]/80 bg-[#F9EDE6]/96 px-5 py-3.5 backdrop-blur-md sm:-mx-8 sm:px-8">
              <div>
                <p className="text-[9px] font-medium tracking-[0.22em] text-[#A61519]/80 uppercase">
                  {t.indicativePrice}
                </p>
                <p className="font-serif text-xl font-medium text-[#2A1112] sm:text-2xl">
                  {activeCopy.price}
                </p>
              </div>
              <a
                href="#lock-order"
                className="flex min-h-10 shrink-0 items-center justify-center bg-[#A61519] px-5 text-[10px] font-medium tracking-[0.18em] text-[#F9EDE6] uppercase transition-colors hover:bg-[#BC2527]"
              >
                {t.lockOrder}
              </a>
            </div>

            <div className="pt-5">
              <p className="text-[10px] font-medium tracking-[0.22em] text-[#A61519] uppercase">
                {activeCopy.category}
              </p>
              <h2 className="mt-1 font-serif text-2xl leading-tight font-normal text-[#2A1112] sm:text-3xl">
                {activeCopy.name}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#2A1112]/80 sm:text-sm">
                {activeCopy.description}
              </p>

              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-[#E8C3B2]/80 py-3 text-[11px]">
                <div>
                  <dt className="tracking-[0.12em] text-[#2A1112]/55 uppercase">
                    {activeCopy.specs.purityLabel}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#2A1112]">
                    {activeCopy.specs.purity}
                  </dd>
                </div>
                <div>
                  <dt className="tracking-[0.12em] text-[#2A1112]/55 uppercase">
                    {activeCopy.specs.weightLabel}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#2A1112]">
                    {activeCopy.specs.weight}
                  </dd>
                </div>
                <div className="col-span-2">
                  <dt className="tracking-[0.12em] text-[#2A1112]/55 uppercase">
                    {activeCopy.specs.gemstoneLabel}
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#2A1112]">
                    {activeCopy.specs.gemstone}
                  </dd>
                </div>
              </dl>

              <a
                href="#appointment"
                className="mt-4 flex min-h-10 w-full items-center justify-center border border-[#A61519]/40 bg-[#F9EDE6]/80 px-4 text-[10px] font-medium tracking-[0.16em] text-[#A61519] uppercase transition-colors hover:border-[#A61519] hover:bg-[#A61519] hover:text-[#F9EDE6]"
              >
                {t.appointment}
              </a>

              {/* Mobile Editorial Gallery Section Below */}
              <div className="mt-10 border-t border-[#E8C3B2]/80 pt-8">
                <p className="text-[10px] font-medium tracking-[0.24em] text-[#A61519] uppercase">
                  {t.galleryEyebrow}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-normal text-[#2A1112]">
                  {t.galleryHeading}
                </h3>

                <div className="mt-6 flex w-full flex-col gap-7">
                  {activeProduct.gallery.map((item, idx) => (
                    <figure key={item.src}>
                      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E8C3B2]/75 bg-[#F1E0D4]/45">
                        <Image
                          src={item.src}
                          alt={item.alt[locale]}
                          fill
                          sizes="(max-width: 1023px) 100vw, 820px"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="mt-2.5 flex items-baseline gap-2.5 text-[10px] tracking-[0.15em] text-[#2A1112]/65 uppercase">
                        <span className="font-medium text-[#A61519]">
                          0{idx + 1}
                        </span>
                        <span>{item.caption[locale]}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
