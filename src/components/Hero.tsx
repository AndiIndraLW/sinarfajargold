"use client";

import Image from "next/image";
import {
  memo,
  type CSSProperties,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { GemFilters } from "@/components/GemFilters";
import { NavDrawer } from "@/components/NavDrawer";
import { ProductDetailOverlay } from "@/components/ProductDetailOverlay";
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
  isPrimaryLcp: boolean;
  isSelected: boolean;
  isDismissed: boolean;
  focusTransform: FocusTransform | null;
  onRegisterSlot: (id: ProductId, el: HTMLDivElement | null) => void;
  onSelect: (id: ProductId) => void;
  onCanvasZoom: (clientX: number, clientY: number) => void;
  onCanvasZoomEnd: () => void;
};

const JewelryPiece = memo(function JewelryPiece({
  product,
  locale,
  inspectPrefix,
  isPrimaryLcp,
  isSelected,
  isDismissed,
  focusTransform,
  onRegisterSlot,
  onSelect,
  onCanvasZoom,
  onCanvasZoomEnd,
}: JewelryPieceProps) {
  const containerRef = useRef<HTMLButtonElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number>(0);
  const latestPosRef = useRef<{ x: number; y: number } | null>(null);
  const localized = product.copy[locale];

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const setSlotNode = useCallback(
    (el: HTMLDivElement | null) => {
      onRegisterSlot(product.id, el);
    },
    [onRegisterSlot, product.id],
  );

  const handlePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    const el = containerRef.current;
    if (el) {
      rectRef.current = el.getBoundingClientRect();
    }
    if (isSelected || isDismissed) return;
    onCanvasZoom(event.clientX, event.clientY);
  };

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (isDismissed) return;
    latestPosRef.current = { x: event.clientX, y: event.clientY };

    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        const el = containerRef.current;
        const pos = latestPosRef.current;
        if (!el || !pos) return;

        const rect = rectRef.current ?? el.getBoundingClientRect();
        rectRef.current = rect;
        const nx = ((pos.x - rect.left) / rect.width) * 2 - 1;
        const ny = ((pos.y - rect.top) / rect.height) * 2 - 1;
        const clampedX = Math.max(-1, Math.min(1, nx));
        const clampedY = Math.max(-1, Math.min(1, ny));
        const dist = Math.min(1, Math.hypot(clampedX, clampedY));

        el.style.setProperty("--mx", clampedX.toFixed(3));
        el.style.setProperty("--my", clampedY.toFixed(3));
        el.style.setProperty("--mdist", dist.toFixed(3));

        if (!isSelected) {
          onCanvasZoom(pos.x, pos.y);
        }
      });
    }
  };

  const handlePointerLeave = () => {
    rectRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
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
      ref={setSlotNode}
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
            priority={isPrimaryLcp}
            loading="eager"
            sizes={product.sizes}
            className={`jewelry-shadow ${product.shadowClass} ${product.imageWidthClass} h-auto select-none object-contain`}
            draggable={false}
          />
        </button>
      </div>
    </div>
  );
});

export function Hero() {
  const [locale, setLocale] = useState<Locale>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<ProductId | null>(null);
  const [displayedId, setDisplayedId] = useState<ProductId>("necklace");
  const [hasOpenedDetail, setHasOpenedDetail] = useState(false);
  const [focusTransform, setFocusTransform] = useState<FocusTransform | null>(
    null,
  );
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [asideScrolled, setAsideScrolled] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroRectRef = useRef<DOMRect | null>(null);
  const heroPointerRafRef = useRef<number>(0);
  const heroPointerPosRef = useRef<{ x: number; y: number } | null>(null);
  const scrollRafRef = useRef<number>(0);
  const canvasRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const detailScrollRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const selectedIdRef = useRef<ProductId | null>(null);
  const videoCoveredRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const slotRefs = useRef<Record<ProductId, HTMLDivElement | null>>({
    earrings: null,
    necklace: null,
    ring: null,
  });

  selectedIdRef.current = selectedId;

  const t = COPY[locale];
  const isDetailOpen = selectedId !== null;
  const activeProduct =
    JEWELRY_PRODUCTS.find((p) => p.id === (selectedId ?? displayedId)) ??
    JEWELRY_PRODUCTS[0];

  const syncVideoPlayback = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotionRef.current || document.hidden || videoCoveredRef.current) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, []);

  const registerSlot = useCallback(
    (id: ProductId, el: HTMLDivElement | null) => {
      slotRefs.current[id] = el;
    },
    [],
  );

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
      setHasOpenedDetail(true);
      setDisplayedId(id);
      setFocusTransform(nextTransform);
      setSelectedId(id);
      setHeaderScrolled(false);
      setAsideScrolled(false);
      videoCoveredRef.current = false;
      if (veilRef.current) {
        veilRef.current.style.opacity = "0";
      }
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
    setHeaderScrolled(false);
    setAsideScrolled(false);
    videoCoveredRef.current = false;
    if (veilRef.current) {
      veilRef.current.style.opacity = "0";
    }
    if (detailScrollRef.current) {
      detailScrollRef.current.scrollTop = 0;
    }
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.style.setProperty("--zx", "0px");
      canvas.style.setProperty("--zy", "0px");
      canvas.style.setProperty("--zscale", "1");
    }
    syncVideoPlayback();
  }, [syncVideoPlayback]);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const handleDetailScroll = useCallback(() => {
    if (scrollRafRef.current) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = 0;
      const el = detailScrollRef.current;
      if (!el) return;
      const progress = Math.max(0, Math.min(1, el.scrollTop / 280));
      if (veilRef.current) {
        veilRef.current.style.opacity = String(
          selectedIdRef.current !== null ? progress * 0.96 : 0,
        );
      }

      const nextHeader = progress > 0.12;
      const nextAside = progress > 0.2;
      setHeaderScrolled((prev) => (prev === nextHeader ? prev : nextHeader));
      setAsideScrolled((prev) => (prev === nextAside ? prev : nextAside));

      const nextCovered = progress >= 0.95;
      if (videoCoveredRef.current !== nextCovered) {
        videoCoveredRef.current = nextCovered;
        syncVideoPlayback();
      }
    });
  }, [syncVideoPlayback]);

  const scrollToGallery = useCallback(() => {
    galleryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleCanvasZoom = useCallback((clientX: number, clientY: number) => {
    if (selectedIdRef.current !== null) return;
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;
    const rect = heroRectRef.current ?? hero.getBoundingClientRect();
    heroRectRef.current = rect;
    const zoomScale = 1.14;
    const dx = clientX - (rect.left + rect.width / 2);
    const dy = clientY - (rect.top + rect.height / 2);
    const tx = -dx * (zoomScale - 1);
    const ty = -dy * (zoomScale - 1);

    canvas.style.setProperty("--zx", `${tx.toFixed(2)}px`);
    canvas.style.setProperty("--zy", `${ty.toFixed(2)}px`);
    canvas.style.setProperty("--zscale", String(zoomScale));
  }, []);

  const handleCanvasZoomEnd = useCallback(() => {
    if (selectedIdRef.current !== null) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.style.setProperty("--zx", "0px");
    canvas.style.setProperty("--zy", "0px");
    canvas.style.setProperty("--zscale", "1");
  }, []);

  const handleHeroPointerEnter = () => {
    if (heroRef.current) {
      heroRectRef.current = heroRef.current.getBoundingClientRect();
    }
  };

  const handleHeroPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (selectedIdRef.current !== null) return;
    heroPointerPosRef.current = { x: event.clientX, y: event.clientY };

    if (!heroPointerRafRef.current) {
      heroPointerRafRef.current = requestAnimationFrame(() => {
        heroPointerRafRef.current = 0;
        const el = heroRef.current;
        const pos = heroPointerPosRef.current;
        if (!el || !pos || selectedIdRef.current !== null) return;

        const rect = heroRectRef.current ?? el.getBoundingClientRect();
        heroRectRef.current = rect;
        const nx = ((pos.x - rect.left) / rect.width) * 2 - 1;
        const ny = ((pos.y - rect.top) / rect.height) * 2 - 1;
        el.style.setProperty("--hx", Math.max(-1, Math.min(1, nx)).toFixed(3));
        el.style.setProperty("--hy", Math.max(-1, Math.min(1, ny)).toFixed(3));
      });
    }
  };

  const handleHeroPointerLeave = () => {
    heroRectRef.current = null;
    if (heroPointerRafRef.current) {
      cancelAnimationFrame(heroPointerRafRef.current);
      heroPointerRafRef.current = 0;
    }
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty("--hx", "0");
    el.style.setProperty("--hy", "0");
    handleCanvasZoomEnd();
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleMotionChange = () => {
      reducedMotionRef.current = mediaQuery.matches;
      syncVideoPlayback();
    };

    const handleVisibilityChange = () => {
      syncVideoPlayback();
    };

    const handleWindowResize = () => {
      heroRectRef.current = null;
    };

    handleMotionChange();
    mediaQuery.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleWindowResize, { passive: true });
    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleWindowResize);
      if (heroPointerRafRef.current) {
        cancelAnimationFrame(heroPointerRafRef.current);
      }
      if (scrollRafRef.current) {
        cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, [syncVideoPlayback]);

  useEffect(() => {
    if (!selectedId) return;
    const handleResize = () => {
      setFocusTransform(computeFocusTransform(selectedId));
    };
    window.addEventListener("resize", handleResize, { passive: true });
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
      onPointerEnter={handleHeroPointerEnter}
      onPointerMove={handleHeroPointerMove}
      onPointerLeave={handleHeroPointerLeave}
      style={{ "--hx": 0, "--hy": 0 } as CSSProperties}
      className="relative isolate h-dvh w-full overflow-hidden bg-[#F9EDE6] text-[#2A1112]"
    >
      {/* Top Navigation (anchored above zoomable canvas & detail scroll) */}
      <header
        className={`absolute top-0 right-0 left-0 z-30 w-full transition-colors duration-300 ${
          isDetailOpen && headerScrolled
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
              src="/assets/logo2.webp"
              alt="Sinar Fajar Gold"
              width={2000}
              height={1414}
              sizes="(max-width: 640px) 136px, 181px"
              loading="eager"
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
      <NavDrawer
        menuOpen={menuOpen}
        isDetailOpen={isDetailOpen}
        nav={t.nav}
        appointmentLabel={t.appointment}
        closeMenuLabel={t.closeMenu}
        onClose={closeMenu}
        onCloseDetail={closeDetail}
      />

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
            src="/assets/bg-hero-loop.mp4"
            poster="/assets/bg-hero-poster.webp"
            width={1280}
            height={720}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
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
          <GemFilters />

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
                  isPrimaryLcp={product.id === "necklace"}
                  isSelected={isSelected}
                  isDismissed={isDismissed}
                  focusTransform={isSelected ? focusTransform : null}
                  onRegisterSlot={registerSlot}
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
        ref={veilRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="pointer-events-none absolute inset-0 z-10 bg-[#F9EDE6] transition-opacity duration-200"
      />

      {/* Product Detail Overlay (Smooth Editorial Page Transition + Scrollable Gallery) */}
      <ProductDetailOverlay
        isDetailOpen={isDetailOpen}
        hasOpenedDetail={hasOpenedDetail}
        asideScrolled={asideScrolled}
        locale={locale}
        activeProduct={activeProduct}
        labels={t}
        detailScrollRef={detailScrollRef}
        galleryRef={galleryRef}
        onScroll={handleDetailScroll}
        onClose={closeDetail}
        onScrollToGallery={scrollToGallery}
      />
    </div>
  );
}
