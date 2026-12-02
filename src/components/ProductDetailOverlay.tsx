"use client";

import Image from "next/image";
import { memo, type RefObject } from "react";
import type { JewelryProduct, Locale } from "@/data/products";

type DetailCopyLabels = {
  readonly backToCollection: string;
  readonly indicativePrice: string;
  readonly lockOrder: string;
  readonly appointment: string;
  readonly scrollForGallery: string;
  readonly galleryEyebrow: string;
  readonly galleryHeading: string;
};

type ProductDetailOverlayProps = {
  isDetailOpen: boolean;
  hasOpenedDetail: boolean;
  asideScrolled: boolean;
  locale: Locale;
  activeProduct: JewelryProduct;
  labels: DetailCopyLabels;
  detailScrollRef: RefObject<HTMLElement | null>;
  galleryRef: RefObject<HTMLDivElement | null>;
  onScroll: () => void;
  onClose: () => void;
  onScrollToGallery: () => void;
};

export const ProductDetailOverlay = memo(function ProductDetailOverlay({
  isDetailOpen,
  hasOpenedDetail,
  asideScrolled,
  locale,
  activeProduct,
  labels,
  detailScrollRef,
  galleryRef,
  onScroll,
  onClose,
  onScrollToGallery,
}: ProductDetailOverlayProps) {
  const activeCopy = activeProduct.copy[locale];

  return (
    <section
      ref={detailScrollRef}
      onScroll={onScroll}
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
          onClick={onClose}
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
          <span>{labels.backToCollection}</span>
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
                onClick={onScrollToGallery}
                className="group mt-7 inline-flex items-center gap-2.5 text-[10px] font-medium tracking-[0.24em] text-[#A61519]/85 uppercase transition-colors hover:text-[#A61519]"
              >
                <span>{labels.scrollForGallery}</span>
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
              {labels.galleryEyebrow}
            </p>
            <h3 className="mt-2 font-serif text-3xl font-normal tracking-[0.01em] text-[#2A1112] xl:text-4xl">
              {labels.galleryHeading}
            </h3>

            {hasOpenedDetail && (
              <div className="mt-10 flex w-full max-w-[820px] flex-col gap-10">
                {activeProduct.gallery.map((item, idx) => (
                  <figure
                    key={item.src}
                    className="editorial-gallery-item group"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E8C3B2]/75 bg-[#F1E0D4]/45">
                      <Image
                        src={item.src}
                        alt={item.alt[locale]}
                        fill
                        loading="lazy"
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
            )}
          </div>
        </div>

        {/* Right Track: Sticky Indicative Price, Specs & Actions */}
        <div className="lg:pt-[min(14dvh,112px)] lg:pb-24">
          <aside
            style={{
              transitionDelay: isDetailOpen ? "400ms" : "0ms",
            }}
            className={`detail-panel-ease sticky top-6 w-full border p-6 transition-all duration-700 ${
              asideScrolled
                ? "border-[#E8C3B2]/80 bg-[#F9EDE6]/88 shadow-[0_20px_50px_-28px_rgba(42,17,18,0.2)] backdrop-blur-md"
                : "border-transparent bg-transparent"
            } ${
              isDetailOpen
                ? "pointer-events-auto translate-x-0 opacity-100"
                : "pointer-events-none translate-x-8 opacity-0"
            }`}
          >
            <p className="text-[10px] font-medium tracking-[0.24em] text-[#A61519]/80 uppercase">
              {labels.indicativePrice}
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
                {labels.lockOrder}
              </a>
              <a
                href="#appointment"
                className="flex min-h-11 w-full items-center justify-center border border-[#A61519]/40 bg-[#F9EDE6]/70 px-6 text-[11px] font-medium tracking-[0.2em] text-[#A61519] uppercase transition-all duration-300 hover:border-[#A61519] hover:bg-[#A61519] hover:text-[#F9EDE6]"
              >
                {labels.appointment}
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
                {labels.indicativePrice}
              </p>
              <p className="font-serif text-xl font-medium text-[#2A1112] sm:text-2xl">
                {activeCopy.price}
              </p>
            </div>
            <a
              href="#lock-order"
              className="flex min-h-10 shrink-0 items-center justify-center bg-[#A61519] px-5 text-[10px] font-medium tracking-[0.18em] text-[#F9EDE6] uppercase transition-colors hover:bg-[#BC2527]"
            >
              {labels.lockOrder}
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
              {labels.appointment}
            </a>

            {/* Mobile Editorial Gallery Section Below */}
            <div className="mt-10 border-t border-[#E8C3B2]/80 pt-8">
              <p className="text-[10px] font-medium tracking-[0.24em] text-[#A61519] uppercase">
                {labels.galleryEyebrow}
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-normal text-[#2A1112]">
                {labels.galleryHeading}
              </h3>

              {hasOpenedDetail && (
                <div className="mt-6 flex w-full flex-col gap-7">
                  {activeProduct.gallery.map((item, idx) => (
                    <figure key={item.src} className="editorial-gallery-item">
                      <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#E8C3B2]/75 bg-[#F1E0D4]/45">
                        <Image
                          src={item.src}
                          alt={item.alt[locale]}
                          fill
                          loading="lazy"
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
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
