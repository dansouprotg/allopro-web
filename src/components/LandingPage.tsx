"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  RiAppleFill,
  RiArrowRightLine,
  RiBriefcase4Fill,
  RiCarFill,
  RiCheckboxCircleFill,
  RiCloseLine,
  RiDropFill,
  RiFlashlightFill,
  RiGlobalLine,
  RiGooglePlayFill,
  RiHammerFill,
  RiHomeSmileFill,
  RiMapPin2Line,
  RiPaintBrushFill,
  RiPlantFill,
  RiQrCodeLine,
  RiScissorsCutFill,
  RiSearchLine,
  RiServerLine,
  RiShieldCheckFill,
  RiSmartphoneLine,
  RiStarFill,
  RiTempColdLine,
  RiTimeLine,
  RiToolsFill,
  RiTranslate2,
  RiTruckFill,
  RiTShirtFill,
} from "@remixicon/react";
import {
  API_URL,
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
  className = "w-6 h-6",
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
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [submittedSearch, setSubmittedSearch] = useState<string>("");
  const [vendors, setVendors] = useState<VendorUser[]>([]);
  const [liveServices, setLiveServices] = useState<ServiceItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [apiLive, setApiLive] = useState<boolean>(false);

  const t = COPY[lang];
  const featuredTrades = SERVICE_CATEGORIES.filter((c) => c.illustration);

  useEffect(() => {
    let cancelled = false;
    fetchServices().then(({ services, live }) => {
      if (!cancelled) {
        if (services.length > 0) setLiveServices(services);
        if (live) setApiLive(true);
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
      ({ vendors: data, live }) => {
        if (!cancelled) {
          setVendors(data);
          if (live) setApiLive(true);
          setIsLoading(false);
        }
      }
    );
    return () => {
      cancelled = true;
    };
  }, [selectedCategory, submittedSearch]);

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
    <div className="min-h-screen flex flex-col bg-white text-[#0B1324]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="Allo Rapido"
              width={32}
              height={32}
              className="object-contain"
            />
            <span className="font-extrabold text-xl tracking-tight text-[#0B1324]">
              Allo <span className="text-[#E62E2D]">Rapido</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
            <a href="#services" className="hover:text-[#1D4ED8] transition-colors">
              {t.nav.services}
            </a>
            <a href="#directory" className="hover:text-[#1D4ED8] transition-colors">
              {t.nav.directory}
            </a>
            <a href="#how-it-works" className="hover:text-[#1D4ED8] transition-colors">
              {t.nav.howItWorks}
            </a>
            <a href="#become-pro" className="hover:text-[#1D4ED8] transition-colors">
              {t.nav.becomePro}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "fr" : "en")}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-slate-300 bg-white text-[#0B1324] text-xs font-bold hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors cursor-pointer"
              aria-label="Toggle language"
            >
              <RiTranslate2 className="w-4 h-4" />
              {lang === "en" ? "FR" : "EN"}
            </button>
            <a
              href="#download"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#E62E2D] text-white text-sm font-bold hover:bg-[#C81E1D] transition-colors"
            >
              {t.nav.download}
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="arch-grid bg-white pt-12 pb-24 sm:pt-16 sm:pb-28 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="border-l-4 border-[#E62E2D] pl-3 text-xs font-bold uppercase tracking-widest text-[#E62E2D] mb-5">
                {t.hero.kicker}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#0B1324] leading-[1.08]">
                {t.hero.title}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                {t.hero.subtitle}
              </p>

              {/* Search Bar */}
              <form
                onSubmit={handleSearchSubmit}
                className="mt-8 max-w-xl flex flex-col sm:flex-row gap-2.5 bg-white p-2 rounded-md border border-slate-300"
              >
                <div className="flex-1 flex items-center gap-2.5 px-3">
                  <RiSearchLine className="w-5 h-5 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.hero.searchPlaceholder}
                    className="w-full py-2.5 text-sm sm:text-base text-[#0B1324] placeholder-slate-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-md bg-[#E62E2D] text-white text-sm font-bold hover:bg-[#C81E1D] transition-colors cursor-pointer shrink-0"
                >
                  {t.hero.searchCta}
                </button>
              </form>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1D4ED8] text-white text-sm font-bold hover:bg-[#1E40AF] transition-colors"
                >
                  {t.hero.browseServices}
                  <RiArrowRightLine className="w-4 h-4" />
                </a>
                <a
                  href="#directory"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-slate-300 bg-white text-[#0B1324] text-sm font-bold hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
                >
                  {t.nav.directory}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md bg-white border border-slate-200 rounded-lg p-4">
                <Image
                  src="/illustrations/hero-handyman.png"
                  alt="Allo Rapido Handyman"
                  width={520}
                  height={520}
                  priority
                  className="w-full h-auto rounded-md object-contain"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Dark Navy Services Showcase + Overlapping 3-Block Trust Strip */}
        <section id="services" className="bg-[#0B1324] text-white pb-16 sm:pb-20">
          {/* 3-Block Overlap Strip */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-12 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#1D4ED8] rounded-md p-6 border border-[#2563EB]">
                <RiShieldCheckFill className="w-7 h-7 text-white mb-3" />
                <h2 className="font-bold text-base text-white">
                  {t.hero.trust1Title}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-blue-100 leading-relaxed">
                  {t.hero.trust1Desc}
                </p>
              </div>

              <div className="bg-[#E62E2D] rounded-md p-6 border border-[#DC2626]">
                <RiQrCodeLine className="w-7 h-7 text-white mb-3" />
                <h2 className="font-bold text-base text-white">
                  {t.hero.trust2Title}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-red-50 leading-relaxed">
                  {t.hero.trust2Desc}
                </p>
              </div>

              <div className="bg-[#1D4ED8] rounded-md p-6 border border-[#2563EB]">
                <RiTranslate2 className="w-7 h-7 text-white mb-3" />
                <h2 className="font-bold text-base text-white">
                  {t.hero.trust3Title}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-blue-100 leading-relaxed">
                  {t.hero.trust3Desc}
                </p>
              </div>
            </div>
          </div>

          {/* Services Heading */}
          <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#E62E2D] mb-2">
                  {t.services.kicker}
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  {t.services.title}
                </h2>
                <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-2xl">
                  {t.services.subtitle}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 self-start">
                <span
                  className={`w-2 h-2 rounded-xs ${
                    apiLive ? "bg-[#E62E2D]" : "bg-slate-400"
                  }`}
                />
                {t.services.liveTag}
              </div>
            </div>

            {/* 4 Featured Illustrated Trade Cards (Image 2 style) */}
            <div className="mb-12">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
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
                      className={`group text-left rounded-lg overflow-hidden border transition-colors cursor-pointer bg-slate-900 ${
                        active
                          ? "border-[#E62E2D] ring-2 ring-[#E62E2D]"
                          : "border-slate-700 hover:border-[#1D4ED8]"
                      }`}
                    >
                      <div className="aspect-square w-full overflow-hidden bg-slate-900">
                        <img
                          src={trade.illustration}
                          alt={lang === "en" ? trade.en : trade.fr}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform"
                        />
                      </div>
                      <div className="p-4 flex items-center justify-between bg-[#111C33] border-t border-slate-800">
                        <div>
                          <div className="font-bold text-base text-white">
                            {lang === "en" ? trade.en : trade.fr}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5">
                            {t.services.filterBtn}
                          </div>
                        </div>
                        <span className="w-8 h-8 rounded-md bg-[#1D4ED8] group-hover:bg-[#E62E2D] text-white flex items-center justify-center transition-colors">
                          <RiArrowRightLine className="w-4 h-4" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Full 12-Service Catalog Grid */}
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
                {t.services.catalogLabel}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SERVICE_CATEGORIES.map((cat) => {
                  const active = selectedCategory === cat.apiName;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => selectServiceAndScroll(cat.apiName)}
                      className={`text-left p-5 rounded-md border transition-colors cursor-pointer flex items-start gap-4 ${
                        active
                          ? "bg-[#1D4ED8] border-[#60A5FA]"
                          : "bg-[#111C33] border-slate-800 hover:border-[#1D4ED8]"
                      }`}
                    >
                      <div
                        className={`w-11 h-11 rounded-md flex items-center justify-center shrink-0 ${
                          active
                            ? "bg-[#E62E2D] text-white"
                            : "bg-[#0B1324] border border-slate-700 text-white"
                        }`}
                      >
                        <ServiceIcon categoryKey={cat.key} className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-base text-white">
                          {lang === "en" ? cat.en : cat.fr}
                        </div>
                        <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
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

        {/* Live Professionals / Vendors Directory */}
        <section
          id="directory"
          className="py-16 sm:py-20 bg-[#F4F6F9] border-b border-slate-200"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8] mb-2">
                  {t.directory.kicker}
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1324]">
                  {t.directory.title}
                </h2>
                <p className="mt-1.5 text-slate-600 text-sm sm:text-base">
                  {t.directory.subtitle}
                </p>
              </div>

              <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-md text-xs font-bold bg-white border border-slate-300 text-[#0B1324]">
                <span
                  className={`w-2 h-2 rounded-xs ${
                    apiLive ? "bg-[#1D4ED8]" : "bg-slate-400"
                  }`}
                />
                {apiLive ? t.directory.apiStatusOnline : t.directory.apiStatusFallback}
              </div>
            </div>

            {/* Sharp Rectangular Filter Buttons (NO pills) */}
            <div className="flex flex-wrap items-center gap-2 mb-8">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("");
                  setSubmittedSearch("");
                  setSearchQuery("");
                }}
                className={`px-3.5 py-2 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                  !selectedCategory && !submittedSearch
                    ? "bg-[#1D4ED8] text-white border border-[#1D4ED8]"
                    : "bg-white text-slate-700 border border-slate-300 hover:border-[#1D4ED8]"
                }`}
              >
                {t.directory.allCategories}
              </button>

              {SERVICE_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.apiName;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() =>
                      setSelectedCategory(active ? "" : cat.apiName)
                    }
                    className={`px-3.5 py-2 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#E62E2D] text-white border border-[#E62E2D]"
                        : "bg-white text-slate-700 border border-slate-300 hover:border-[#1D4ED8]"
                    }`}
                  >
                    {lang === "en" ? cat.en : cat.fr}
                  </button>
                );
              })}

              {submittedSearch && (
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedSearch("");
                    setSearchQuery("");
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-md text-xs font-bold bg-[#0B1324] text-white cursor-pointer"
                >
                  <span>&ldquo;{submittedSearch}&rdquo;</span>
                  <RiCloseLine className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {isLoading ? (
              <div className="py-16 text-center text-slate-500 text-sm font-medium">
                {t.directory.loading}
              </div>
            ) : vendors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {vendors.map((vendor) => {
                  const p = vendor.profile;
                  const cover = p?.images?.[0] || getFallbackIllustration(vendor);
                  return (
                    <div
                      key={vendor.id}
                      className="rounded-lg border border-slate-200 bg-white overflow-hidden flex flex-col"
                    >
                      <div className="h-44 bg-[#F4F6F9] flex items-center justify-center relative overflow-hidden border-b border-slate-200">
                        <img
                          src={cover}
                          alt={`${vendor.firstName} ${vendor.lastName}`}
                          className="w-full h-full object-cover"
                        />
                        {p?.ninVerified && (
                          <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-[#1D4ED8] text-white text-[11px] font-bold">
                            <RiShieldCheckFill className="w-3.5 h-3.5" />
                            {t.directory.verified}
                          </span>
                        )}
                      </div>

                      <div className="p-5 flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-bold text-lg text-[#0B1324]">
                              {vendor.firstName} {vendor.lastName}
                            </h3>
                            <p className="text-sm font-semibold text-[#1D4ED8]">
                              {p?.profession || "Service Provider"}
                            </p>
                          </div>
                          <div className="inline-flex items-center gap-1 px-2 py-1 rounded-sm bg-slate-100 border border-slate-200 text-[#0B1324] text-xs font-bold">
                            <RiStarFill className="w-3.5 h-3.5 text-[#E62E2D]" />
                            {(p?.averageRating ?? 5).toFixed(1)}
                          </div>
                        </div>

                        {p?.description && (
                          <p className="mt-2.5 text-sm text-slate-600 line-clamp-2">
                            {p.description}
                          </p>
                        )}

                        <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500 font-medium">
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
                          {p?.yearsOfExperience != null && (
                            <span>
                              • {p.yearsOfExperience} {t.directory.years}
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
                                className="px-2 py-0.5 rounded-sm bg-[#F4F6F9] border border-slate-200 text-[#0B1324] text-[11px] font-semibold"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between">
                          <span className="text-xs font-bold text-[#1D4ED8]">
                            {t.directory.available}
                          </span>
                          <a
                            href="#download"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#E62E2D] hover:bg-[#C81E1D] text-white text-xs font-bold transition-colors"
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
              <div className="rounded-lg border border-slate-200 bg-white p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-8">
                <div className="w-36 h-36 shrink-0 rounded-md overflow-hidden bg-[#F4F6F9] border border-slate-200">
                  <img
                    src="/illustrations/why-handyman.png"
                    alt="Allo Rapido Pro"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#E62E2D] mb-2">
                    <RiBriefcase4Fill className="w-4 h-4" />
                    {t.directory.emptyTitle}
                  </div>
                  <p className="text-slate-600 text-sm sm:text-base max-w-xl">
                    {t.directory.empty}
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-3">
                    {(selectedCategory || submittedSearch) && (
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory("");
                          setSubmittedSearch("");
                          setSearchQuery("");
                        }}
                        className="px-4 py-2 rounded-md border border-slate-300 text-[#0B1324] text-xs font-bold hover:border-[#1D4ED8] cursor-pointer"
                      >
                        {t.directory.clearSearch}
                      </button>
                    )}
                    <a
                      href="#become-pro"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1D4ED8] text-white text-xs font-bold hover:bg-[#1E40AF]"
                    >
                      {t.pro.cta}
                      <RiArrowRightLine className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* How It Works Split Section */}
        <section id="how-it-works" className="py-16 sm:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="arch-grid rounded-lg border border-slate-200 bg-[#F4F6F9] p-6">
                <Image
                  src="/illustrations/why-handyman.png"
                  alt="Allo Rapido Technician"
                  width={480}
                  height={480}
                  className="w-full h-auto rounded-md object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8] mb-2">
                {t.how.kicker}
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1324]">
                {t.how.title}
              </h2>
              <p className="mt-2 text-slate-600 text-base">{t.how.subtitle}</p>

              <div className="mt-8 space-y-5">
                {t.how.steps.map((step, i) => (
                  <div
                    key={step.title}
                    className="flex items-start gap-4 p-5 rounded-md border border-slate-200 bg-[#F4F6F9]"
                  >
                    <div
                      className={`w-10 h-10 rounded-md font-extrabold text-sm text-white flex items-center justify-center shrink-0 ${
                        i === 1 ? "bg-[#E62E2D]" : "bg-[#1D4ED8]"
                      }`}
                    >
                      0{i + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-[#0B1324]">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <a
                  href="#directory"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#E62E2D] text-white text-sm font-bold hover:bg-[#C81E1D] transition-colors"
                >
                  {t.how.cta}
                  <RiArrowRightLine className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Become a Verified Pro Full-Width Banner */}
        <section
          id="become-pro"
          className="arch-grid-dark bg-[#1D4ED8] text-white py-16 sm:py-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            <div className="max-w-2xl">
              <div className="border-l-4 border-[#E62E2D] pl-3 text-xs font-bold uppercase tracking-widest text-blue-100 mb-4">
                {t.pro.kicker}
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {t.pro.title}
              </h2>
              <p className="mt-3 text-blue-100 text-base leading-relaxed">
                {t.pro.desc}
              </p>
              <ul className="mt-6 space-y-3 text-sm text-white font-medium">
                {t.pro.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2.5">
                    <RiCheckboxCircleFill className="w-5 h-5 text-[#E62E2D] bg-white rounded-sm shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0">
              <a
                href="#download"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-md bg-[#E62E2D] text-white font-bold text-sm sm:text-base hover:bg-[#C81E1D] transition-colors border border-red-400"
              >
                {t.pro.cta}
                <RiArrowRightLine className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* App Download + Platform Info Cards */}
        <section id="download" className="py-16 sm:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="text-xs font-bold uppercase tracking-widest text-[#E62E2D] mb-2">
                {t.app.kicker}
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1324]">
                {t.app.title}
              </h2>
              <p className="mt-2 text-slate-600 text-base">{t.app.subtitle}</p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <a
                  href="#download"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#0B1324] text-white text-sm font-bold hover:bg-slate-800 transition-colors"
                >
                  <RiAppleFill className="w-5 h-5" />
                  {t.app.ios}
                </a>
                <a
                  href="#download"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#E62E2D] text-white text-sm font-bold hover:bg-[#C81E1D] transition-colors"
                >
                  <RiGooglePlayFill className="w-5 h-5" />
                  {t.app.android}
                </a>
              </div>
              <p className="mt-4 text-xs text-slate-500 font-medium">
                {t.app.note}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-3">
              {t.app.infoCards.map((card, idx) => (
                <div
                  key={card.label}
                  className="flex items-center gap-4 p-4 rounded-md border border-slate-200 bg-[#F4F6F9]"
                >
                  <div className="w-10 h-10 rounded-md bg-white border border-slate-200 flex items-center justify-center text-[#1D4ED8] shrink-0">
                    {idx === 0 ? (
                      <RiGlobalLine className="w-5 h-5" />
                    ) : idx === 1 ? (
                      <RiServerLine className="w-5 h-5 text-[#E62E2D]" />
                    ) : (
                      <RiSmartphoneLine className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">
                      {card.label}
                    </div>
                    <div className="text-sm font-bold text-[#0B1324]">
                      {card.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Dark Navy Footer */}
      <footer className="bg-[#0B1324] text-slate-300 border-t border-slate-800 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-5 text-sm">
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="Allo Rapido"
              width={26}
              height={26}
              className="object-contain"
            />
            <span className="font-extrabold text-white">Allo Rapido</span>
            <span className="text-slate-400">— {t.footer.tagline}</span>
          </div>
          <div className="flex items-center gap-6 text-xs sm:text-sm">
            <a
              href={`${API_URL}/docs`}
              target="_blank"
              rel="noreferrer"
              className="text-slate-300 hover:text-white font-semibold transition-colors"
            >
              {t.footer.apiLink}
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
