"use client";

import Image from "next/image";
import { memo } from "react";

type NavItem = {
  readonly label: string;
  readonly href: string;
};

type NavDrawerProps = {
  menuOpen: boolean;
  isDetailOpen: boolean;
  nav: readonly NavItem[];
  appointmentLabel: string;
  closeMenuLabel: string;
  onClose: () => void;
  onCloseDetail: () => void;
};

export const NavDrawer = memo(function NavDrawer({
  menuOpen,
  isDetailOpen,
  nav,
  appointmentLabel,
  closeMenuLabel,
  onClose,
  onCloseDetail,
}: NavDrawerProps) {
  return (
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
        onClick={onClose}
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
            src="/assets/logo2.webp"
            alt="Sinar Fajar Gold"
            width={2000}
            height={1414}
            sizes="125px"
            loading="lazy"
            fetchPriority="low"
            className="-my-5 h-22 w-auto object-contain"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={closeMenuLabel}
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
          {nav.map((item, idx) => (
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
                  onClose();
                  if (item.href === "#collections" && isDetailOpen) {
                    onCloseDetail();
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
            onClick={onClose}
            className="flex min-h-12 w-full items-center justify-center bg-[#A61519] px-6 text-xs font-medium tracking-[0.2em] text-[#F9EDE6] uppercase transition-colors duration-300 hover:bg-[#BC2527]"
          >
            {appointmentLabel}
          </a>
        </div>
      </nav>
    </div>
  );
});
