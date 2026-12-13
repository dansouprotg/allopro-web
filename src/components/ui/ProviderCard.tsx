import React from "react";
import {
  RiArrowRightLine,
  RiMapPin2Line,
  RiShieldCheckFill,
  RiStarFill,
  RiTimeLine,
} from "@remixicon/react";
import type { VendorUser } from "@/lib/api";
import { AvatarIllustration } from "./AvatarIllustration";

interface ProviderCardProps {
  vendor: VendorUser;
  index: number;
  labels: {
    verified: string;
    available: string;
    jobs: string;
    years: string;
    bookCta: string;
  };
}

export function ProviderCard({ vendor, index, labels }: ProviderCardProps) {
  const p = vendor.profile;

  return (
    <div className="group rounded-[24px] bg-white border border-slate-200/80 p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(15,23,42,0.08)]">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="relative shrink-0">
              <AvatarIllustration index={index} size={58} className="rounded-full" />
              {p?.ninVerified && (
                <span
                  title={labels.verified}
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#3A6DF0] text-white flex items-center justify-center ring-2 ring-white"
                >
                  <RiShieldCheckFill className="w-3.5 h-3.5" />
                </span>
              )}
            </div>
            <div>
              <h3 className="font-display font-bold text-base sm:text-lg text-[#0F172A] leading-tight">
                {vendor.firstName} {vendor.lastName}
              </h3>
              <p className="text-xs font-bold text-[#3A6DF0] mt-0.5">
                {p?.profession || "Service Provider"}
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEF1F1] text-[#D43D3B] text-xs font-extrabold shrink-0">
            <RiStarFill className="w-3.5 h-3.5 text-[#E54D4B]" />
            <span>{(p?.averageRating ?? 5).toFixed(1)}</span>
          </div>
        </div>

        {p?.description && (
          <p className="mt-3.5 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {p.description}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500 font-medium">
          {p?.location && (
            <span className="inline-flex items-center gap-1">
              <RiMapPin2Line className="w-3.5 h-3.5 text-[#E54D4B]" />
              {p.location}
            </span>
          )}
          {p?.workHours && (
            <span className="inline-flex items-center gap-1">
              <RiTimeLine className="w-3.5 h-3.5 text-[#3A6DF0]" />
              {p.workHours}
            </span>
          )}
          {p?.yearsOfExperience != null && (
            <span>
              {p.yearsOfExperience}+ {labels.years}
            </span>
          )}
          <span>
            {p?.totalJobs ?? 0} {labels.jobs}
          </span>
        </div>

        {p?.specialties && p.specialties.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {p.specialties.slice(0, 3).map((spec) => (
              <span
                key={spec}
                className="px-2.5 py-1 rounded-full bg-[#EDF2FE] text-[#1D4ED8] text-[11px] font-bold"
              >
                {spec}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
          <span className="w-2 h-2 rounded-full bg-[#3A6DF0]" />
          {labels.available}
        </span>
        <a
          href="#download"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E54D4B] hover:bg-[#D43D3B] text-white text-xs font-bold transition-colors"
        >
          {labels.bookCta}
          <RiArrowRightLine className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
