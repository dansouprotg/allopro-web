"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  RiAppleFill,
  RiArrowRightLine,
  RiChat3Line,
  RiCheckboxCircleFill,
  RiCloseLine,
  RiDoubleQuotesL,
  RiGooglePlayFill,
  RiQrCodeLine,
  RiShieldCheckFill,
  RiStarFill,
  RiTranslate2,
} from "@remixicon/react";
import {
  fetchServices,
  fetchVendors,
  type ServiceItem,
  type VendorUser,
} from "@/lib/api";
import { COPY, SERVICE_CATEGORIES, type Lang } from "@/lib/translations";
import { FloatingNav } from "./ui/FloatingNav";
import { SearchBar } from "./ui/SearchBar";
import { SectionEyebrow } from "./ui/SectionEyebrow";
import { ServiceCard } from "./ui/ServiceCard";
import { WavyDivider } from "./ui/WavyDivider";
import { StepCard } from "./ui/StepCard";
import { ProviderCard } from "./ui/ProviderCard";
import { EmptyState } from "./ui/EmptyState";

const HERO_FAN_CARDS = [
  {
    key: "plumbing",
    apiName: "Plumbing",
    image: "/illustrations/trade-plumbing.png",
    wrapClass: "hidden md:block -rotate-6 translate-y-6 scale-95 z-10",
  },
  {
    key: "electrical",
    apiName: "Electrical",
    image: "/illustrations/trade-electrical.png",
    wrapClass: "hidden sm:block -rotate-3 translate-y-3 z-20",
  },
  {
    key: "repair",
    apiName: "",
    image: "/illustrations/hero-handyman.png",
    wrapClass: "rotate-0 -translate-y-2 scale-105 z-30 shadow-2xl",
  },
  {
    key: "carpentry",
    apiName: "Carpentry",
    image: "/illustrations/trade-carpentry.png",
    wrapClass: "hidden sm:block rotate-3 translate-y-3 z-20",
  },
  {
    key: "cleaning",
    apiName: "Cleaning",
    image: "/illustrations/trade-cleaning.png",
    wrapClass: "hidden md:block rotate-6 translate-y-6 scale-95 z-10",
  },
];

export default function LandingPage() {
  const [lang, setLang] = useState<Lang>("en");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [minRating, setMinRating] = useState<number>(0);
  const [verifiedOnly, setVerifiedOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [locationQuery, setLocationQuery] = useState<string>("");
  const [submittedSearch, setSubmittedSearch] = useState<string>("");
  const [vendors, setVendors] = useState<VendorUser[]>([]);
  const [, setLiveServices] = useState<ServiceItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const t = COPY[lang];
  const topTwoServices = SERVICE_CATEGORIES.slice(0, 2);
  const nextThreeServices = SERVICE_CATEGORIES.slice(2, 5);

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
      if (locationQuery.trim()) {
        const loc = (v.profile?.location || "").toLowerCase();
        if (!loc.includes(locationQuery.trim().toLowerCase())) return false;
      }
      return true;
    });
  }, [vendors, minRating, verifiedOnly, locationQuery]);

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
    setLocationQuery("");
    setSubmittedSearch("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      {/* Full-Bleed Blue-to-Navy Hero (Reference B) */}
      <div className="hero-sky-gradient relative overflow-hidden pb-20 sm:pb-28">
        {/* Subtle decorative sky/cloud forms in palette tints */}
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white/5 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-28 -right-24 w-[420px] h-[420px] rounded-full bg-[#60A5FA]/20 blur-3xl"
          aria-hidden="true"
        />
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-6 left-0 w-full h-32 sm:h-44 opacity-25"
          aria-hidden="true"
        >
          <path
            d="M0,120 C160,50 320,110 480,70 C640,30 800,95 960,55 C1120,15 1280,85 1440,40 L1440,160 L0,160 Z"
            fill="#FFFFFF"
          />
        </svg>

        <FloatingNav
          lang={lang}
          onToggleLang={() => setLang(lang === "en" ? "fr" : "en")}
          nav={t.nav}
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-bold tracking-wider uppercase mb-5">
            <RiShieldCheckFill className="w-4 h-4 text-[#FEF1F1]" />
            <span>{t.hero.kicker}</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[62px] tracking-tight text-white max-w-3xl mx-auto leading-[1.06]">
            {t.hero.title}
          </h1>

          <p className="mt-4 text-sm sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
            {t.hero.subtitle}
          </p>

          <div className="mt-8">
            <SearchBar
              query={searchQuery}
              onQueryChange={setSearchQuery}
              location={locationQuery}
              onLocationChange={setLocationQuery}
              queryPlaceholder={t.hero.searchPlaceholder}
              locationPlaceholder={t.hero.locationPlaceholder}
              ctaLabel={t.hero.searchCta}
              onSubmit={handleSearchSubmit}
            />
          </div>

          {/* Fanned 5-Card Row of Tall Rounded Illustrated Cards */}
          <div className="mt-12 sm:mt-14 flex items-end justify-center gap-3 sm:gap-4 max-w-5xl mx-auto px-2">
            {HERO_FAN_CARDS.map((card, i) => {
              const cat = SERVICE_CATEGORIES.find((c) => c.key === card.key);
              const label = cat ? (lang === "en" ? cat.en : cat.fr) : "Allo Rapido";
              return (
                <button
                  key={`${card.key}-${i}`}
                  type="button"
                  onClick={() =>
                    card.apiName
                      ? selectServiceAndScroll(card.apiName)
                      : document
                          .getElementById("services")
                          ?.scrollIntoView({ behavior: "smooth" })
                  }
                  className={`group relative w-[200px] sm:w-[190px] lg:w-[210px] aspect-[3/4] rounded-[24px] overflow-hidden border-2 border-white/80 bg-white shadow-[0_20px_45px_rgba(15,23,42,0.22)] transition-transform duration-300 hover:-translate-y-2 cursor-pointer shrink-0 ${card.wrapClass}`}
                >
                  <img
                    src={card.image}
                    alt={label}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 right-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#0F172A] text-xs font-bold truncate shadow-sm">
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Overlapping White Sheet + Compact Trust Strip + 01 Discover Popular Services */}
      <section
        id="services"
        className="relative z-20 -mt-10 sm:-mt-14 rounded-t-[36px] sm:rounded-t-[48px] bg-white pt-8 sm:pt-10 pb-14"
      >
        {/* Compact Overlapping Trust Strip (Asymmetric weight) */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-14 sm:-mt-16 mb-14">
          <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-slate-200/85 shadow-[0_16px_40px_rgba(15,23,42,0.08)] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-5 flex items-center gap-3.5 md:border-r md:border-slate-200/80 md:pr-4">
              <div className="w-12 h-12 rounded-2xl bg-[#3A6DF0] text-white flex items-center justify-center shrink-0">
                <RiShieldCheckFill className="w-6 h-6" />
              </div>
              <div>
                <div className="font-display font-bold text-sm sm:text-base text-[#0F172A]">
                  {t.hero.trust1Title}
                </div>
                <p className="text-xs text-slate-500 mt-0.5 leading-snug">
                  {t.hero.trust1Desc}
                </p>
              </div>
            </div>

            <div className="md:col-span-4 flex items-center gap-3 md:border-r md:border-slate-200/80 md:pr-4">
              <div className="w-11 h-11 rounded-2xl bg-[#FEF1F1] text-[#E54D4B] flex items-center justify-center shrink-0">
                <RiQrCodeLine className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs sm:text-sm text-[#0F172A]">
                  {t.hero.trust2Title}
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  {t.hero.trust2Desc}
                </p>
              </div>
            </div>

            <div className="md:col-span-3 flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#EDF2FE] text-[#1D4ED8] flex items-center justify-center shrink-0">
                <RiTranslate2 className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs sm:text-sm text-[#0F172A]">
                  {t.hero.trust3Title}
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  {t.hero.trust3Desc}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 01 Discover — Popular Services */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <SectionEyebrow
              num={t.services.eyebrowNum}
              label={t.services.kicker}
              tone="blue"
              centered
            />
            <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#0F172A]">
              {t.services.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              {t.services.subtitle}
            </p>
          </div>

          {/* Row 1: 2 Image-Forward Cards + Editorial Quote Block (Reference B) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-5">
            {topTwoServices.map((cat) => (
              <div key={cat.key} className="md:col-span-4">
                <ServiceCard
                  title={lang === "en" ? cat.en : cat.fr}
                  illustration={cat.illustration}
                  active={selectedCategory === cat.apiName}
                  onClick={() => selectServiceAndScroll(cat.apiName)}
                />
              </div>
            ))}

            <div className="md:col-span-4 rounded-[24px] bg-[#F4F7FE] border border-[#D9E4FC] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <RiDoubleQuotesL className="w-8 h-8 text-[#3A6DF0] mb-3" />
                <p className="font-display font-bold text-lg sm:text-xl text-[#0F172A] leading-snug">
                  {t.services.quoteText}
                </p>
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[#E54D4B]">
                  {t.services.quoteAuthor}
                </p>
              </div>

              <div className="mt-6">
                <a
                  href="#all-services-band"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#D9E4FC] text-[#1D4ED8] hover:bg-[#3A6DF0] hover:text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  {t.services.viewAllBtn}
                  <RiArrowRightLine className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Row 2: 3 Image-Forward Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {nextThreeServices.map((cat) => (
              <ServiceCard
                key={cat.key}
                title={lang === "en" ? cat.en : cat.fr}
                illustration={cat.illustration}
                active={selectedCategory === cat.apiName}
                onClick={() => selectServiceAndScroll(cat.apiName)}
                aspectClass="aspect-[4/4]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Wavy Divider + Colorful 12-Service Chip Band (Reference B) */}
      <div id="all-services-band">
        <WavyDivider fill="#EDF2FE" />
        <section className="bg-[#EDF2FE] py-8 sm:py-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <div className="text-xs font-bold uppercase tracking-widest text-[#1D4ED8] mb-5">
              {t.services.catalogLabel}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {SERVICE_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.apiName;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => selectServiceAndScroll(cat.apiName)}
                    style={!active ? { backgroundColor: "#FFFFFF" } : undefined}
                    className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold border transition-all duration-200 cursor-pointer ${
                      active
                        ? "bg-[#E54D4B] text-white border-[#E54D4B] shadow-md -translate-y-0.5"
                        : "text-[#0F172A] border-slate-200/80 hover:border-[#3A6DF0] hover:-translate-y-0.5 shadow-sm"
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{
                        backgroundColor: active ? "#FFFFFF" : cat.dotColor,
                      }}
                    />
                    <span>{lang === "en" ? cat.en : cat.fr}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
        <WavyDivider fill="#EDF2FE" flip />
      </div>

      {/* 02 How It Works — Book in 3 Steps (Warm Blush Tint Band) */}
      <section id="how-it-works" className="bg-[#FFF6F5] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <SectionEyebrow
              num={t.how.eyebrowNum}
              label={t.how.kicker}
              tone="red"
              centered
            />
            <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl lg:text-[42px] tracking-tight text-[#0F172A]">
              {t.how.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              {t.how.subtitle}
            </p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Connecting dashed visual line on desktop */}
            <div
              className="hidden md:block absolute top-1/3 left-[18%] right-[18%] border-t-2 border-dashed border-[#FBDADA] z-0"
              aria-hidden="true"
            />
            {t.how.steps.map((step, i) => (
              <div key={step.title} className="relative z-10">
                <StepCard
                  stepNumber={`0${i + 1}`}
                  title={step.title}
                  description={step.desc}
                  image={step.image}
                  accent={i === 1 ? "red" : "blue"}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Local Experts — Featured Professionals + Pill/Toggle Filters */}
      <section id="directory" className="bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <SectionEyebrow
                num={t.directory.eyebrowNum}
                label={t.directory.kicker}
                tone="blue"
              />
              <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#0F172A]">
                {t.directory.title}
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                {t.directory.subtitle}
              </p>
            </div>
            <div className="px-4 py-2 rounded-full bg-[#F4F7FE] border border-[#D9E4FC] text-xs font-bold text-[#1D4ED8] self-start">
              {t.directory.sidebar.showing} {filteredVendors.length}{" "}
              {t.directory.sidebar.results}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Clean Pill & Toggle Filter Sidebar */}
            <aside className="lg:col-span-4 xl:col-span-3 rounded-[24px] bg-[#F6F7FA] border border-slate-200/80 p-5 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-base text-[#0F172A]">
                  {t.directory.sidebar.servicesTitle}
                </h3>
                {(selectedCategory ||
                  minRating > 0 ||
                  verifiedOnly ||
                  submittedSearch ||
                  locationQuery) && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs font-bold text-[#E54D4B] hover:underline cursor-pointer"
                  >
                    {t.directory.sidebar.reset}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("")}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    !selectedCategory
                      ? "bg-[#3A6DF0] text-white"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-[#3A6DF0]"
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
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? "bg-[#E54D4B] text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:border-[#3A6DF0]"
                      }`}
                    >
                      {lang === "en" ? cat.en : cat.fr}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-slate-200/80">
                <h4 className="font-display font-bold text-sm text-[#0F172A] mb-3">
                  {t.directory.sidebar.ratingTitle}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    { value: 0, label: t.directory.sidebar.allRatings },
                    { value: 4, label: t.directory.sidebar.rating4 },
                    { value: 4.5, label: t.directory.sidebar.rating45 },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setMinRating(opt.value)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        minRating === opt.value
                          ? "bg-[#3A6DF0] text-white"
                          : "bg-white text-slate-600 border border-slate-200"
                      }`}
                    >
                      <RiStarFill
                        className={`w-3.5 h-3.5 ${
                          minRating === opt.value ? "text-white" : "text-[#E54D4B]"
                        }`}
                      />
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between">
                <span className="font-display font-bold text-sm text-[#0F172A]">
                  {t.directory.sidebar.verifiedOnly}
                </span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={verifiedOnly}
                  onClick={() => setVerifiedOnly(!verifiedOnly)}
                  className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                    verifiedOnly ? "bg-[#3A6DF0]" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      verifiedOnly ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </aside>

            {/* Right Professionals Grid */}
            <div className="lg:col-span-8 xl:col-span-9">
              {submittedSearch && (
                <div className="mb-4">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedSearch("");
                      setSearchQuery("");
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#FEF1F1] text-[#D43D3B] border border-[#FBDADA] cursor-pointer"
                  >
                    <span>&ldquo;{submittedSearch}&rdquo;</span>
                    <RiCloseLine className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {[0, 1, 2].map((s) => (
                    <div
                      key={s}
                      className="rounded-[24px] bg-[#F6F7FA] border border-slate-200/60 p-5 h-60 animate-pulse"
                    />
                  ))}
                </div>
              ) : filteredVendors.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filteredVendors.map((vendor, index) => (
                    <ProviderCard
                      key={vendor.id}
                      vendor={vendor}
                      index={index}
                      labels={{
                        verified: t.directory.verified,
                        available: t.directory.available,
                        jobs: t.directory.jobs,
                        years: t.directory.years,
                        bookCta: t.directory.bookCta,
                      }}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title={t.directory.emptyTitle}
                  description={t.directory.empty}
                  ctaLabel={t.pro.cta}
                  onReset={
                    selectedCategory ||
                    minRating > 0 ||
                    verifiedOnly ||
                    submittedSearch ||
                    locationQuery
                      ? resetFilters
                      : undefined
                  }
                  resetLabel={t.directory.clearSearch}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 04 For Pros — Deep Blue-to-Navy Gradient Showcase */}
      <section id="become-pro" className="py-10 sm:py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="pro-navy-gradient rounded-[32px] p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-white overflow-hidden">
            <div className="lg:col-span-8">
              <SectionEyebrow
                num={t.pro.eyebrowNum}
                label={t.pro.kicker}
                tone="light"
              />
              <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-tight">
                {t.pro.title}
              </h2>
              <p className="mt-3 text-blue-100 text-sm sm:text-base max-w-2xl leading-relaxed">
                {t.pro.desc}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {t.pro.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 p-4 flex items-start gap-2.5 text-xs font-semibold text-white"
                  >
                    <RiCheckboxCircleFill className="w-4 h-4 text-[#FEF1F1] shrink-0 mt-0.5" />
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <a
                  href="#download"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E54D4B] hover:bg-[#D43D3B] text-white text-sm sm:text-base font-bold transition-colors shadow-lg"
                >
                  {t.pro.cta}
                  <RiArrowRightLine className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="w-64 sm:w-72 rounded-[26px] bg-white/95 p-3 shadow-2xl">
                <img
                  src="/illustrations/why-handyman.png"
                  alt={t.pro.title}
                  loading="lazy"
                  className="w-full h-auto rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05 Mobile App Section */}
      <section id="download" className="bg-[#F4F7FE] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <SectionEyebrow
              num={t.app.eyebrowNum}
              label={t.app.kicker}
              tone="red"
            />
            <h2 className="mt-4 font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#0F172A]">
              {t.app.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              {t.app.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <a
                href="#download"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0F172A] text-white text-sm font-bold hover:bg-slate-800 transition-colors shadow-sm"
              >
                <RiAppleFill className="w-5 h-5" />
                {t.app.ios}
              </a>
              <a
                href="#download"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#E54D4B] text-white text-sm font-bold hover:bg-[#D43D3B] transition-colors shadow-sm"
              >
                <RiGooglePlayFill className="w-5 h-5" />
                {t.app.android}
              </a>
            </div>
            <p className="mt-4 text-xs text-slate-500 font-medium">{t.app.note}</p>
          </div>

          <div className="lg:col-span-6 space-y-3.5">
            {t.app.highlights.map((item, idx) => (
              <div
                key={item.title}
                className="flex items-start gap-4 p-5 rounded-[22px] bg-white border border-slate-200/75 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
              >
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                    idx === 1
                      ? "bg-[#FEF1F1] text-[#E54D4B]"
                      : "bg-[#EDF2FE] text-[#3A6DF0]"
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
                  <div className="font-display font-bold text-base text-[#0F172A]">
                    {item.title}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navy Footer */}
      <footer className="bg-[#0F172A] text-slate-300 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            <Image
              src="/logo.png"
              alt="Allo Rapido"
              width={26}
              height={26}
              className="object-contain shrink-0"
            />
            <span className="font-display font-extrabold text-white whitespace-nowrap">
              Allo Rapido
            </span>
            <span className="text-slate-400 text-center sm:text-left">— {t.footer.tagline}</span>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm">
            <a href="#services" className="text-slate-300 hover:text-white transition-colors">
              {t.nav.services}
            </a>
            <a href="#how-it-works" className="text-slate-300 hover:text-white transition-colors">
              {t.nav.howItWorks}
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
