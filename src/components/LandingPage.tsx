"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  RiAppleFill,
  RiArrowRightLine,
  RiBriefcase4Fill,
  RiCarFill,
  RiChat3Line,
  RiCheckboxCircleFill,
  RiCloseLine,
  RiDropFill,
  RiFlashlightFill,
  RiGooglePlayFill,
  RiHammerFill,
  RiHomeSmileFill,
  RiMapPin2Line,
  RiPaintBrushFill,
  RiPlantFill,
  RiQrCodeLine,
  RiScissorsCutFill,
  RiSearchLine,
  RiShieldCheckFill,
  RiStarFill,
  RiTempColdLine,
  RiTimeLine,
  RiToolsFill,
  RiTranslate2,
  RiTruckFill,
  RiTShirtFill,
} from "@remixicon/react";
import {
  fetchServices,
  fetchVendors,
  type ServiceItem,
  type VendorUser,
} from "@/lib/api";
import {
  COPY,
  SERVICE_CATEGORIES,
  type CategoryMeta,
  type Lang,
} from "@/lib/translations";

function ServiceIcon({
  categoryKey,
  className = "w-5 h-5",
}: {
  categoryKey: string;
  className?: string;
}) {
  switch (categoryKey) {
    case "plumbing":
      return <RiDropFill className={className} />;
    case "electrical":
      return <RiFlashlightFill className={className} />;
    case "carpentry":
      return <RiHammerFill className={className} />;
    case "painting":
      return <RiPaintBrushFill className={className} />;
    case "cleaning":
      return <RiHomeSmileFill className={className} />;
    case "hairBeauty":
      return <RiScissorsCutFill className={className} />;
    case "mechanic":
      return <RiCarFill className={className} />;
    case "acRepair":
      return <RiTempColdLine className={className} />;
    case "gardening":
      return <RiPlantFill className={className} />;
    case "moving":
      return <RiTruckFill className={className} />;
    case "laundry":
      return <RiTShirtFill className={className} />;
    case "repair":
    default:
      return <RiToolsFill className={className} />;
  }
}

function getFallbackIllustration(vendor: VendorUser): string {
  const profession = (vendor.profile?.profession || "").toLowerCase();
  const specs = (vendor.profile?.specialties || []).join(" ").toLowerCase();
  const combined = `${profession} ${specs}`;
  if (combined.includes("plumb") || combined.includes("plomb")) {
    return "/illustrations/trade-plumbing.png";
  }
  if (combined.includes("electr")) {
    return "/illustrations/trade-electrical.png";
  }
  if (combined.includes("carpent") || combined.includes("menuis")) {
    return "/illustrations/trade-carpentry.png";
  }
  if (combined.includes("paint") || combined.includes("peint")) {
    return "/illustrations/trade-painting.png";
  }
  return "/illustrations/why-handyman.png";
}

export default function LandingPage() {
  const [lang, setLang] = useState<Lang>("en");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [minRating, setMinRating] = useState<number>(0);
  const [verifiedOnly, setVerifiedOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [submittedSearch, setSubmittedSearch] = useState<string>("");
  const [vendors, setVendors] = useState<VendorUser[]>([]);
  const [liveServices, setLiveServices] = useState<ServiceItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const t = COPY[lang];
  const featuredTrades = SERVICE_CATEGORIES.filter((c) => c.illustration);

  useEffect(() => {
    let cancelled = false;
    fetchServices().then(({ services }) => {
      if (!cancelled && services.length > 0) {
        setLiveServices(services);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    fetchVendors(selectedCategory || undefined, submittedSearch || undefined).then(
      ({ vendors: data }) => {
        if (!cancelled) {
          setVendors(data);
          setIsLoading(false);
        }
      }
    );
    return () => {
      cancelled = true;
    };
  }, [selectedCategory, submittedSearch]);

  const filteredVendors = useMemo(() => {
    return vendors.filter((v) => {
      const rating = v.profile?.averageRating ?? 5;
      if (minRating > 0 && rating < minRating) return false;
      if (verifiedOnly && !v.profile?.ninVerified) return false;
      return true;
    });
  }, [vendors, minRating, verifiedOnly]);

  const selectServiceAndScroll = (apiName: string) => {
    setSelectedCategory((prev) => (prev === apiName ? "" : apiName));
    const el = document.getElementById("directory");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedSearch(searchQuery.trim());
    const el = document.getElementById("directory");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const resetFilters = () => {
    setSelectedCategory("");
    setMinRating(0);
    setVerifiedOnly(false);
    setSearchQuery("");
    setSubmittedSearch("");
  };

  const getServiceDescription = (cat: CategoryMeta): string => {
    if (lang === "en") {
      const liveMatch = liveServices.find(
        (s) => s.name.toLowerCase() === cat.apiName.toLowerCase()
      );
      if (liveMatch?.description) return liveMatch.description;
      return cat.descEn;
    }
    return cat.descFr;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7FA] text-[#1E293B]">
      {/* Frosted Glass Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="Allo Rapido"
              width={32}
              height={32}
              className="object-contain"
            />
            <span className="font-extrabold text-xl tracking-tight text-[#1E293B]">
              Allo <span className="text-[#E54D4B]">Rapido</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#services" className="hover:text-[#3A6DF0] transition-colors">
              {t.nav.services}
            </a>
            <a href="#directory" className="hover:text-[#3A6DF0] transition-colors">
              {t.nav.directory}
            </a>
            <a href="#how-it-works" className="hover:text-[#3A6DF0] transition-colors">
              {t.nav.howItWorks}
            </a>
            <a href="#become-pro" className="hover:text-[#3A6DF0] transition-colors">
              {t.nav.becomePro}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "fr" : "en")}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white/90 text-[#1E293B] text-xs font-bold hover:border-[#3A6DF0] hover:text-[#3A6DF0] transition-colors cursor-pointer"
              aria-label="Toggle language"
            >
              <RiTranslate2 className="w-4 h-4" />
              {lang === "en" ? "FR" : "EN"}
            </button>
            <a
              href="#download"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E54D4B] text-white text-sm font-bold hover:bg-[#D43D3B] transition-colors"
            >
              {t.nav.download}
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section — Airy Framed Card */}
        <section className="pt-8 pb-10 sm:pt-10 sm:pb-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-3xl bg-white border border-slate-200/75 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-sm">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 border-l-3 border-[#E54D4B] pl-3 text-xs font-bold uppercase tracking-widest text-[#E54D4B] mb-5">
                  {t.hero.kicker}
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[50px] font-extrabold tracking-tight text-[#1E293B] leading-[1.1]">
                  {t.hero.title}
                </h1>

                <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                  {t.hero.subtitle}
                </p>

                {/* Search Bar */}
                <form
                  onSubmit={handleSearchSubmit}
                  className="mt-8 max-w-xl flex flex-col sm:flex-row gap-2 bg-[#F6F7FA] p-2 rounded-2xl border border-slate-200/90"
                >
                  <div className="flex-1 flex items-center gap-2.5 px-3">
                    <RiSearchLine className="w-5 h-5 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.hero.searchPlaceholder}
                      className="w-full py-2.5 text-sm sm:text-base bg-transparent text-[#1E293B] placeholder-slate-400 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-[#E54D4B] text-white text-sm font-bold hover:bg-[#D43D3B] transition-colors cursor-pointer shrink-0"
                  >
                    {t.hero.searchCta}
                  </button>
                </form>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href="#services"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3A6DF0] text-white text-sm font-bold hover:bg-[#2E5EDB] transition-colors"
                  >
                    {t.hero.browseServices}
                    <RiArrowRightLine className="w-4 h-4" />
                  </a>
                  <a
                    href="#directory"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-[#1E293B] text-sm font-bold hover:border-[#3A6DF0] hover:text-[#3A6DF0] transition-colors"
                  >
                    {t.nav.directory}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-md rounded-2xl bg-[#F3F6FD] border border-[#D9E4FC]/70 p-4">
                  <Image
                    src="/illustrations/hero-handyman.png"
                    alt="Allo Rapido Handyman"
                    width={520}
                    height={520}
                    priority
                    className="w-full h-auto rounded-xl object-contain bg-white"
                  />
                  <div className="mt-3 flex items-center justify-between px-4 py-3 rounded-xl bg-white/85 backdrop-blur-md border border-slate-200/70">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#1E293B]">
                      <RiShieldCheckFill className="w-4 h-4 text-[#3A6DF0]" />
                      <span>{t.hero.glassTag}</span>
                    </div>
                    <span className="text-[11px] font-bold text-[#E54D4B]">
                      EN / FR
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Airy Trust Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
              <div className="rounded-2xl bg-white/85 backdrop-blur-md border border-slate-200/75 p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#EDF2FE] border border-[#D9E4FC] text-[#3A6DF0] flex items-center justify-center shrink-0">
                  <RiShieldCheckFill className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-sm text-[#1E293B]">
                    {t.hero.trust1Title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                    {t.hero.trust1Desc}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/85 backdrop-blur-md border border-slate-200/75 p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FEF1F1] border border-[#FBDADA] text-[#E54D4B] flex items-center justify-center shrink-0">
                  <RiQrCodeLine className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-sm text-[#1E293B]">
                    {t.hero.trust2Title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                    {t.hero.trust2Desc}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-white/85 backdrop-blur-md border border-slate-200/75 p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#EDF2FE] border border-[#D9E4FC] text-[#3A6DF0] flex items-center justify-center shrink-0">
                  <RiTranslate2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-sm text-[#1E293B]">
                    {t.hero.trust3Title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                    {t.hero.trust3Desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Trades + Service Catalog (Light, Airy) */}
        <section id="services" className="py-10 sm:py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="mb-8">
              <div className="text-xs font-bold uppercase tracking-widest text-[#3A6DF0] mb-2">
                {t.services.kicker}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
                {t.services.title}
              </h2>
              <p className="mt-1.5 text-slate-600 text-sm sm:text-base max-w-2xl">
                {t.services.subtitle}
              </p>
            </div>

            {/* 4 Illustrated Featured Trade Cards */}
            <div className="mb-10">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                {t.services.featuredLabel}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {featuredTrades.map((trade) => {
                  const active = selectedCategory === trade.apiName;
                  return (
                    <button
                      key={trade.key}
                      type="button"
                      onClick={() => selectServiceAndScroll(trade.apiName)}
                      className={`group text-left rounded-2xl overflow-hidden bg-white border transition-colors cursor-pointer ${
                        active
                          ? "border-[#E54D4B] ring-2 ring-[#E54D4B]/20"
                          : "border-slate-200/80 hover:border-[#3A6DF0]"
                      }`}
                    >
                      <div className="relative aspect-square w-full overflow-hidden bg-slate-100">
                        <img
                          src={trade.illustration}
                          alt={lang === "en" ? trade.en : trade.fr}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/85 backdrop-blur-md border border-white/70 text-[#1E293B] text-xs font-bold">
                          {lang === "en" ? trade.en : trade.fr}
                        </span>
                      </div>
                      <div className="p-4 flex items-center justify-between gap-3">
                        <p className="text-xs text-slate-600 line-clamp-2">
                          {getServiceDescription(trade)}
                        </p>
                        <span className="w-8 h-8 rounded-lg bg-[#EDF2FE] text-[#3A6DF0] group-hover:bg-[#3A6DF0] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                          <RiArrowRightLine className="w-4 h-4" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* All 12 Services Light Grid */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
                {t.services.catalogLabel}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {SERVICE_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.apiName;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => selectServiceAndScroll(cat.apiName)}
                      className={`text-left p-4 rounded-2xl border transition-colors cursor-pointer flex items-start gap-3.5 ${
                        active
                          ? "bg-[#EDF2FE] border-[#3A6DF0]"
                          : "bg-white border-slate-200/75 hover:border-[#3A6DF0]/60"
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                          active
                            ? "bg-[#3A6DF0] text-white"
                            : "bg-[#F6F7FA] border border-slate-200/80 text-[#3A6DF0]"
                        }`}
                      >
                        <ServiceIcon categoryKey={cat.key} className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm text-[#1E293B]">
                          {lang === "en" ? cat.en : cat.fr}
                        </div>
                        <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                          {getServiceDescription(cat)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Marketplace Directory with Left Filter Sidebar (Screenshot #2 pattern) */}
        <section id="directory" className="py-10 sm:py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#E54D4B] mb-2">
                  {t.directory.kicker}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
                  {t.directory.title}
                </h2>
                <p className="mt-1 text-slate-600 text-sm sm:text-base">
                  {t.directory.subtitle}
                </p>
              </div>
              <div className="text-xs font-semibold text-slate-500">
                {t.directory.sidebar.showing} {filteredVendors.length}{" "}
                {t.directory.sidebar.results}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Filter Sidebar */}
              <aside className="lg:col-span-3 space-y-4">
                <div className="rounded-2xl bg-white border border-slate-200/75 p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-[#1E293B]">
                      {t.directory.sidebar.servicesTitle}
                    </h3>
                    {(selectedCategory || minRating > 0 || verifiedOnly || submittedSearch) && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="text-xs font-semibold text-[#3A6DF0] hover:underline cursor-pointer"
                      >
                        {t.directory.sidebar.reset}
                      </button>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    {SERVICE_CATEGORIES.map((cat) => {
                      const active = selectedCategory === cat.apiName;
                      return (
                        <button
                          key={cat.key}
                          type="button"
                          onClick={() =>
                            setSelectedCategory(active ? "" : cat.apiName)
                          }
                          className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? "bg-[#EDF2FE] text-[#3A6DF0]"
                              : "text-slate-600 hover:bg-[#F6F7FA]"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <ServiceIcon categoryKey={cat.key} className="w-4 h-4" />
                            {lang === "en" ? cat.en : cat.fr}
                          </span>
                          <span
                            className={`w-4 h-4 rounded-sm border flex items-center justify-center ${
                              active
                                ? "bg-[#3A6DF0] border-[#3A6DF0] text-white"
                                : "border-slate-300 bg-white"
                            }`}
                          >
                            {active && <RiCheckboxCircleFill className="w-3 h-3" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Rating Filter */}
                <div className="rounded-2xl bg-white border border-slate-200/75 p-5">
                  <h3 className="text-sm font-bold text-[#1E293B] mb-3">
                    {t.directory.sidebar.ratingTitle}
                  </h3>
                  <div className="space-y-1.5">
                    {[
                      { value: 0, label: t.directory.sidebar.allRatings },
                      { value: 4, label: t.directory.sidebar.rating4 },
                      { value: 4.5, label: t.directory.sidebar.rating45 },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setMinRating(opt.value)}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          minRating === opt.value
                            ? "bg-[#EDF2FE] border-[#3A6DF0] text-[#3A6DF0]"
                            : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          <RiStarFill className="w-3.5 h-3.5 text-[#E54D4B]" />
                          {opt.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Verified Only Filter */}
                <div className="rounded-2xl bg-white border border-slate-200/75 p-5">
                  <h3 className="text-sm font-bold text-[#1E293B] mb-3">
                    {t.directory.sidebar.verifiedTitle}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setVerifiedOnly(!verifiedOnly)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      verifiedOnly
                        ? "bg-[#EDF2FE] border-[#3A6DF0] text-[#3A6DF0]"
                        : "bg-white border-slate-200 text-slate-600"
                    }`}
                  >
                    <span>{t.directory.sidebar.verifiedOnly}</span>
                    <span
                      className={`w-4 h-4 rounded-sm border flex items-center justify-center ${
                        verifiedOnly
                          ? "bg-[#3A6DF0] border-[#3A6DF0] text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {verifiedOnly && <RiCheckboxCircleFill className="w-3 h-3" />}
                    </span>
                  </button>
                </div>
              </aside>

              {/* Right Vendor Grid */}
              <div className="lg:col-span-9">
                {submittedSearch && (
                  <div className="mb-4 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedSearch("");
                        setSearchQuery("");
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-200 text-[#1E293B] hover:border-[#E54D4B] cursor-pointer"
                    >
                      <span>&ldquo;{submittedSearch}&rdquo;</span>
                      <RiCloseLine className="w-3.5 h-3.5 text-[#E54D4B]" />
                    </button>
                  </div>
                )}

                {isLoading ? (
                  <div className="rounded-2xl bg-white border border-slate-200/75 py-16 text-center text-slate-500 text-sm font-medium">
                    {t.directory.loading}
                  </div>
                ) : filteredVendors.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {filteredVendors.map((vendor) => {
                      const p = vendor.profile;
                      const cover = p?.images?.[0] || getFallbackIllustration(vendor);
                      return (
                        <div
                          key={vendor.id}
                          className="rounded-2xl border border-slate-200/75 bg-white overflow-hidden flex flex-col"
                        >
                          <div className="h-44 bg-[#F6F7FA] flex items-center justify-center relative overflow-hidden border-b border-slate-200/70">
                            <img
                              src={cover}
                              alt={`${vendor.firstName} ${vendor.lastName}`}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/85 backdrop-blur-md border border-white/70 text-[#1E293B] text-xs font-bold">
                              <RiStarFill className="w-3.5 h-3.5 text-[#E54D4B]" />
                              {(p?.averageRating ?? 5).toFixed(1)}
                            </div>
                            {p?.ninVerified && (
                              <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#3A6DF0]/90 backdrop-blur-md text-white text-[11px] font-bold">
                                <RiShieldCheckFill className="w-3.5 h-3.5" />
                                {t.directory.verified}
                              </span>
                            )}
                          </div>

                          <div className="p-4 flex-1 flex flex-col">
                            <h3 className="font-bold text-base text-[#1E293B]">
                              {vendor.firstName} {vendor.lastName}
                            </h3>
                            <p className="text-xs font-semibold text-[#3A6DF0] mt-0.5">
                              {p?.profession || "Service Provider"}
                            </p>

                            {p?.description && (
                              <p className="mt-2 text-xs text-slate-600 line-clamp-2">
                                {p.description}
                              </p>
                            )}

                            <div className="mt-3 flex flex-wrap gap-2.5 text-[11px] text-slate-500 font-medium">
                              {p?.location && (
                                <span className="inline-flex items-center gap-1">
                                  <RiMapPin2Line className="w-3.5 h-3.5" />
                                  {p.location}
                                </span>
                              )}
                              {p?.workHours && (
                                <span className="inline-flex items-center gap-1">
                                  <RiTimeLine className="w-3.5 h-3.5" />
                                  {p.workHours}
                                </span>
                              )}
                              <span>
                                • {p?.totalJobs ?? 0} {t.directory.jobs}
                              </span>
                            </div>

                            {p?.specialties && p.specialties.length > 0 && (
                              <div className="mt-3 flex flex-wrap gap-1.5">
                                {p.specialties.slice(0, 3).map((spec) => (
                                  <span
                                    key={spec}
                                    className="px-2 py-0.5 rounded-md bg-[#F6F7FA] border border-slate-200/80 text-slate-700 text-[11px] font-semibold"
                                  >
                                    {spec}
                                  </span>
                                ))}
                              </div>
                            )}

                            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                              <span className="text-xs font-bold text-[#3A6DF0]">
                                {t.directory.available}
                              </span>
                              <a
                                href="#download"
                                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#E54D4B] hover:bg-[#D43D3B] text-white text-xs font-bold transition-colors"
                              >
                                {t.directory.bookCta}
                                <RiArrowRightLine className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-slate-200/75 bg-white p-8 flex flex-col sm:flex-row items-center gap-7">
                    <div className="w-36 h-36 shrink-0 rounded-xl overflow-hidden bg-[#F6F7FA] border border-slate-200/70">
                      <img
                        src="/illustrations/why-handyman.png"
                        alt="Allo Rapido Pro"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E54D4B] mb-2">
                        <RiBriefcase4Fill className="w-4 h-4" />
                        {t.directory.emptyTitle}
                      </div>
                      <p className="text-slate-600 text-sm max-w-xl">
                        {t.directory.empty}
                      </p>
                      <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-3">
                        {(selectedCategory || minRating > 0 || verifiedOnly || submittedSearch) && (
                          <button
                            type="button"
                            onClick={resetFilters}
                            className="px-4 py-2 rounded-xl border border-slate-200 text-[#1E293B] text-xs font-bold hover:border-[#3A6DF0] cursor-pointer"
                          >
                            {t.directory.clearSearch}
                          </button>
                        )}
                        <a
                          href="#become-pro"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3A6DF0] text-white text-xs font-bold hover:bg-[#2E5EDB]"
                        >
                          {t.pro.cta}
                          <RiArrowRightLine className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Split Card */}
        <section id="how-it-works" className="py-10 sm:py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-3xl bg-white border border-slate-200/75 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-200/70 bg-[#F6F7FA] p-5">
                  <Image
                    src="/illustrations/why-handyman.png"
                    alt="Allo Rapido Technician"
                    width={480}
                    height={480}
                    className="w-full h-auto rounded-xl object-contain"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="text-xs font-bold uppercase tracking-widest text-[#3A6DF0] mb-2">
                  {t.how.kicker}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
                  {t.how.title}
                </h2>
                <p className="mt-1.5 text-slate-600 text-sm sm:text-base">
                  {t.how.subtitle}
                </p>

                <div className="mt-7 space-y-3.5">
                  {t.how.steps.map((step, i) => (
                    <div
                      key={step.title}
                      className="flex items-start gap-4 p-4 rounded-2xl border border-slate-200/75 bg-[#F6F7FA]"
                    >
                      <div
                        className={`w-10 h-10 rounded-xl font-extrabold text-sm flex items-center justify-center shrink-0 border ${
                          i === 1
                            ? "bg-[#FEF1F1] border-[#FBDADA] text-[#E54D4B]"
                            : "bg-[#EDF2FE] border-[#D9E4FC] text-[#3A6DF0]"
                        }`}
                      >
                        0{i + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-sm sm:text-base text-[#1E293B]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <a
                    href="#directory"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E54D4B] text-white text-sm font-bold hover:bg-[#D43D3B] transition-colors"
                  >
                    {t.how.cta}
                    <RiArrowRightLine className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Become a Pro Banner — Soft Refined Cobalt + Frosted Cards */}
        <section id="become-pro" className="py-10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-3xl bg-[#3A6DF0] text-white p-7 sm:p-11 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="border-l-3 border-[#FBDADA] pl-3 text-xs font-bold uppercase tracking-widest text-blue-100 mb-3">
                  {t.pro.kicker}
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  {t.pro.title}
                </h2>
                <p className="mt-3 text-blue-50 text-sm sm:text-base leading-relaxed">
                  {t.pro.desc}
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {t.pro.bullets.map((bullet) => (
                    <div
                      key={bullet}
                      className="rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 p-3.5 flex items-start gap-2 text-xs text-white font-medium"
                    >
                      <RiCheckboxCircleFill className="w-4 h-4 text-white shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="shrink-0">
                <a
                  href="#download"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#3A6DF0] font-bold text-sm sm:text-base hover:bg-blue-50 transition-colors"
                >
                  {t.pro.cta}
                  <RiArrowRightLine className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Get the App Section (NO Website URL, NO API URL) */}
        <section id="download" className="py-10 pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="rounded-3xl bg-white border border-slate-200/75 p-7 sm:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <div className="text-xs font-bold uppercase tracking-widest text-[#E54D4B] mb-2">
                  {t.app.kicker}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
                  {t.app.title}
                </h2>
                <p className="mt-2 text-slate-600 text-sm sm:text-base">
                  {t.app.subtitle}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#download"
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#1E293B] text-white text-sm font-bold hover:bg-slate-800 transition-colors"
                  >
                    <RiAppleFill className="w-5 h-5" />
                    {t.app.ios}
                  </a>
                  <a
                    href="#download"
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#E54D4B] text-white text-sm font-bold hover:bg-[#D43D3B] transition-colors"
                  >
                    <RiGooglePlayFill className="w-5 h-5" />
                    {t.app.android}
                  </a>
                </div>
                <p className="mt-4 text-xs text-slate-500 font-medium">
                  {t.app.note}
                </p>
              </div>

              <div className="lg:col-span-6 space-y-3">
                {t.app.highlights.map((item, idx) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 p-4 rounded-2xl border border-slate-200/75 bg-[#F6F7FA]"
                  >
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                        idx === 1
                          ? "bg-[#FEF1F1] border-[#FBDADA] text-[#E54D4B]"
                          : "bg-[#EDF2FE] border-[#D9E4FC] text-[#3A6DF0]"
                      }`}
                    >
                      {idx === 0 ? (
                        <RiShieldCheckFill className="w-5 h-5" />
                      ) : idx === 1 ? (
                        <RiChat3Line className="w-5 h-5" />
                      ) : (
                        <RiQrCodeLine className="w-5 h-5" />
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#1E293B]">
                        {item.title}
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#1E293B] text-slate-300 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="Allo Rapido"
              width={24}
              height={24}
              className="object-contain"
            />
            <span className="font-extrabold text-white">Allo Rapido</span>
            <span className="text-slate-400">— {t.footer.tagline}</span>
          </div>
          <div className="flex items-center gap-6 text-xs sm:text-sm">
            <a href="#services" className="text-slate-300 hover:text-white transition-colors">
              {t.nav.services}
            </a>
            <a href="#directory" className="text-slate-300 hover:text-white transition-colors">
              {t.nav.directory}
            </a>
            <span className="text-slate-400">
              © {new Date().getFullYear()} Allo Rapido. {t.footer.rights}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
