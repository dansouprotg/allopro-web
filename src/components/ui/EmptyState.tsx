import React from "react";
import { RiArrowRightLine } from "@remixicon/react";
import { Button } from "./Button";

interface EmptyStateProps {
  title: string;
  description: string;
  ctaLabel: string;
  onReset?: () => void;
  resetLabel?: string;
}

export function EmptyState({
  title,
  description,
  ctaLabel,
  onReset,
  resetLabel,
}: EmptyStateProps) {
  return (
    <div className="rounded-[28px] bg-[#F4F7FE] border border-[#D9E4FC] p-8 sm:p-12 flex flex-col sm:flex-row items-center gap-8">
      <div className="w-44 h-44 shrink-0 rounded-2xl overflow-hidden bg-white border border-slate-200/70 shadow-sm">
        <img
          src="/illustrations/empty-professionals.png"
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex-1 text-center sm:text-left">
        <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#0F172A]">
          {title}
        </h3>
        <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
          {description}
        </p>
        <div className="mt-5 flex flex-wrap justify-center sm:justify-start gap-3">
          {onReset && resetLabel && (
            <Button variant="outline" size="md" onClick={onReset}>
              {resetLabel}
            </Button>
          )}
          <a
            href="#become-pro"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E54D4B] hover:bg-[#D43D3B] text-white text-sm font-bold transition-colors shadow-sm"
          >
            {ctaLabel}
            <RiArrowRightLine className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
