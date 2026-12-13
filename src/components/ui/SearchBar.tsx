import React from "react";
import { RiMapPin2Line, RiSearchLine } from "@remixicon/react";
import { Button } from "./Button";

interface SearchBarProps {
  query: string;
  onQueryChange: (val: string) => void;
  location: string;
  onLocationChange: (val: string) => void;
  queryPlaceholder: string;
  locationPlaceholder: string;
  ctaLabel: string;
  onSubmit: (e: React.FormEvent) => void;
}

export function SearchBar({
  query,
  onQueryChange,
  location,
  onLocationChange,
  queryPlaceholder,
  locationPlaceholder,
  ctaLabel,
  onSubmit,
}: SearchBarProps) {
  return (
    <form
      onSubmit={onSubmit}
      className="w-full max-w-3xl mx-auto bg-white rounded-2xl sm:rounded-full p-2 sm:pl-5 shadow-[0_18px_45px_rgba(15,23,42,0.16)] border border-white/80 flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
    >
      <div className="flex-1 flex items-center gap-2.5 px-3 py-2 sm:py-0">
        <RiSearchLine className="w-5 h-5 text-[#3A6DF0] shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={queryPlaceholder}
          className="w-full text-sm text-[#1E293B] placeholder-slate-400 bg-transparent focus:outline-none"
        />
      </div>

      <div className="hidden sm:block w-px h-7 bg-slate-200" />

      <div className="flex-1 flex items-center gap-2.5 px-3 py-2 sm:py-0 border-t sm:border-t-0 border-slate-100">
        <RiMapPin2Line className="w-5 h-5 text-[#E54D4B] shrink-0" />
        <input
          type="text"
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          placeholder={locationPlaceholder}
          className="w-full text-sm text-[#1E293B] placeholder-slate-400 bg-transparent focus:outline-none"
        />
      </div>

      <Button type="submit" variant="primary" size="md" className="shrink-0 sm:px-7 sm:py-3">
        {ctaLabel}
      </Button>
    </form>
  );
}
