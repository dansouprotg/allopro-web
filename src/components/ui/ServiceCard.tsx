import React from "react";
import { RiArrowRightUpLine } from "@remixicon/react";

interface ServiceCardProps {
  title: string;
  illustration: string;
  active?: boolean;
  onClick: () => void;
  aspectClass?: string;
}

export function ServiceCard({
  title,
  illustration,
  active = false,
  onClick,
  aspectClass = "aspect-[4/5]",
}: ServiceCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative w-full ${aspectClass} rounded-[24px] overflow-hidden text-left transition-all duration-300 cursor-pointer border ${
        active
          ? "border-[#E54D4B] ring-2 ring-[#E54D4B]/30 shadow-lg"
          : "border-slate-200/70 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(15,23,42,0.10)]"
      }`}
    >
      <img
        src={illustration}
        alt={title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
        <span className="px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-[#0F172A] text-xs sm:text-sm font-bold shadow-sm">
          {title}
        </span>
        <span className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-md text-[#1D4ED8] group-hover:bg-[#E54D4B] group-hover:text-white flex items-center justify-center transition-colors shadow-sm shrink-0">
          <RiArrowRightUpLine className="w-4 h-4" />
        </span>
      </div>
    </button>
  );
}
