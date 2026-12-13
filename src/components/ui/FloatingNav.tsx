import React from "react";
import Image from "next/image";
import { RiTranslate2 } from "@remixicon/react";
import type { Lang } from "@/lib/translations";

interface FloatingNavProps {
  lang: Lang;
  onToggleLang: () => void;
  nav: {
    services: string;
    directory: string;
    howItWorks: string;
    becomePro: string;
    download: string;
  };
}

export function FloatingNav({ lang, onToggleLang, nav }: FloatingNavProps) {
  return (
    <header className="sticky top-3 z-50 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto h-16 px-4 sm:px-6 rounded-full bg-white/85 backdrop-blur-md border border-slate-200/75 shadow-[0_10px_30px_rgba(15,23,42,0.08)] flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <Image
            src="/logo.png"
            alt="Allo Rapido"
            width={30}
            height={30}
            className="object-contain"
          />
          <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-[#0F172A] whitespace-nowrap">
            Allo <span className="text-[#E54D4B]">Rapido</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-600">
          <a href="#services" className="hover:text-[#3A6DF0] transition-colors whitespace-nowrap">
            {nav.services}
          </a>
          <a href="#how-it-works" className="hover:text-[#3A6DF0] transition-colors whitespace-nowrap">
            {nav.howItWorks}
          </a>
          <a href="#directory" className="hover:text-[#3A6DF0] transition-colors whitespace-nowrap">
            {nav.directory}
          </a>
          <a href="#become-pro" className="hover:text-[#3A6DF0] transition-colors whitespace-nowrap">
            {nav.becomePro}
          </a>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 bg-white text-[#1E293B] text-xs font-bold hover:border-[#3A6DF0] hover:text-[#3A6DF0] transition-colors cursor-pointer min-h-[38px] whitespace-nowrap"
            aria-label="Toggle language"
          >
            <RiTranslate2 className="w-4 h-4" />
            <span>{lang === "en" ? "FR" : "EN"}</span>
          </button>
          <a
            href="#download"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#E54D4B] text-white text-xs sm:text-sm font-bold hover:bg-[#D43D3B] transition-colors shadow-sm whitespace-nowrap"
          >
            {nav.download}
          </a>
        </div>
      </div>
    </header>
  );
}
