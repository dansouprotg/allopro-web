"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Languages,
  MapPin,
  QrCode,
  Search,
  ShieldCheck,
  Smartphone,
  Star,
  Briefcase,
  ArrowRight,
  Clock,
  Sparkles,
} from "lucide-react";
import {
  API_URL,
  fetchVendors,
  type VendorUser,
} from "@/lib/api";
import {
  COPY,
  SERVICE_CATEGORIES,
  type Lang,
} from "@/lib/translations";

export default function LandingPage() {
  const [lang, setLang] = useState<Lang>("en");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [submittedSearch, setSubmittedSearch] = useState<string>("");
  const [vendors, setVendors] = useState<VendorUser[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [apiLive, setApiLive] = useState<boolean>(false);

  const t = COPY[lang];

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    fetchVendors(selectedCategory || undefined, submittedSearch || undefined).then(
      ({ vendors: data, live }) => {
        if (!cancelled) {
          setVendors(data);
          setApiLive(live);
          setIsLoading(false);
        }
      }
    );
    return () => {
      cancelled = true;
    };
  }, [selectedCategory, submittedSearch]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedSearch(searchQuery.trim());
    const el = document.getElementById("directory");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1E293B]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="Allo Rapido"
              width={36}
              height={36}
              className="rounded-lg object-contain"
            />
            <span className="font-extrabold text-xl tracking-tight text-[#2563EB]">
              {t.brand}
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-[#2563EB] transition-colors">
              {t.nav.services}
            </a>
            <a href="#directory" className="hover:text-[#2563EB] transition-colors">
              {t.nav.directory}
            </a>
            <a href="#how-it-works" className="hover:text-[#2563EB] transition-colors">
              {t.nav.howItWorks}
            </a>
            <a href="#become-pro" className="hover:text-[#2563EB] transition-colors">
              {t.nav.becomePro}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "fr" : "en")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#DBEAFE] text-[#2563EB] text-xs font-semibold hover:bg-blue-200 transition-colors cursor-pointer"
              aria-label="Toggle language"
            >
              <Languages className="w-3.5 h-3.5" />
              {lang === "en" ? "FR" : "EN"}
            </button>
            <a
              href="#download"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors shadow-sm"
            >
              {t.nav.download}
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#EFF6FF] via-white to-[#F8FAFC] pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-xs sm:text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4 text-[#F59E0B]" />
              {t.hero.badge}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 max-w-3xl mx-auto leading-[1.12]">
              {t.hero.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-8 max-w-xl mx-auto flex flex-col sm:flex-row gap-2.5 bg-white p-2 rounded-2xl border border-slate-200 shadow-lg shadow-blue-500/5"
            >
              <div className="flex-1 flex items-center gap-2.5 px-3">
                <Search className="w-5 h-5 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.hero.searchPlaceholder}
                  className="w-full py-2.5 text-sm sm:text-base text-slate-800 placeholder-slate-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors cursor-pointer shrink-0"
              >
                {t.hero.searchCta}
              </button>
            </form>

            {/* Trust pills */}
            <div className="mt-8 flex flex-wrap justify-center gap-4 sm:gap-8 text-xs sm:text-sm font-medium text-slate-600">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                {t.hero.trust1}
              </span>
              <span className="inline-flex items-center gap-2">
                <QrCode className="w-4 h-4 text-[#2563EB]" />
                {t.hero.trust2}
              </span>
              <span className="inline-flex items-center gap-2">
                <Languages className="w-4 h-4 text-[#F59E0B]" />
                {t.hero.trust3}
              </span>
            </div>
          </div>
        </section>

        {/* Service Categories */}
        <section id="services" className="py-14 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                {t.categories.title}
              </h2>
              <p className="mt-1.5 text-slate-600 text-sm sm:text-base">
                {t.categories.subtitle}
              </p>
            </div>
            {selectedCategory && (
              <button
                type="button"
                onClick={() => setSelectedCategory("")}
                className="self-start sm:self-auto px-4 py-2 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
              >
                {t.categories.all}
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.apiName;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(active ? "" : cat.apiName);
                    const el = document.getElementById("directory");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`group flex flex-col items-center p-4 rounded-2xl bg-white border transition-all cursor-pointer ${
                    active
                      ? "border-[#2563EB] ring-2 ring-[#2563EB]/20 shadow-md"
                      : "border-slate-200 hover:border-[#60A5FA] hover:shadow-sm"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${cat.bg} flex items-center justify-center text-2xl mb-2.5 group-hover:scale-105 transition-transform`}
                  >
                    {cat.emoji}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 text-center">
                    {lang === "en" ? cat.en : cat.fr}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Live Directory */}
        <section id="directory" className="py-14 bg-white border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  {t.directory.title}
                </h2>
                <p className="mt-1 text-slate-600 text-sm sm:text-base">
                  {t.directory.subtitle}
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-2 self-start px-3 py-1 rounded-full text-xs font-semibold ${
                  apiLive
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-slate-100 text-slate-600 border border-slate-200"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    apiLive ? "bg-emerald-500" : "bg-slate-400"
                  }`}
                />
                {apiLive ? t.directory.apiStatusOnline : t.directory.apiStatusFallback}
              </span>
            </div>

            {isLoading ? (
              <div className="py-16 text-center text-slate-500 text-sm">
                {t.directory.loading}
              </div>
            ) : vendors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {vendors.map((vendor) => {
                  const p = vendor.profile;
                  const cover = p?.images?.[0];
                  return (
                    <div
                      key={vendor.id}
                      className="rounded-2xl border border-slate-200 bg-[#F8FAFC] overflow-hidden flex flex-col hover:shadow-md transition-shadow"
                    >
                      <div className="h-40 bg-[#EFF6FF] flex items-center justify-center relative overflow-hidden">
                        {cover ? (
                          <img
                            src={cover}
                            alt={`${vendor.firstName} ${vendor.lastName}`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Briefcase className="w-12 h-12 text-[#60A5FA]" />
                        )}
                        {p?.ninVerified && (
                          <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-semibold shadow">
                            <CheckCircle2 className="w-3 h-3" />
                            {t.directory.verified}
                          </span>
                        )}
                      </div>

                      <div className="p-5 flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-bold text-lg text-slate-900">
                              {vendor.firstName} {vendor.lastName}
                            </h3>
                            <p className="text-sm font-medium text-[#2563EB]">
                              {p?.profession || "Service Provider"}
                            </p>
                          </div>
                          <div className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-bold">
                            <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                            {(p?.averageRating ?? 5).toFixed(1)}
                          </div>
                        </div>

                        {p?.description && (
                          <p className="mt-2.5 text-sm text-slate-600 line-clamp-2">
                            {p.description}
                          </p>
                        )}

                        <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500">
                          {p?.location && (
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              {p.location}
                            </span>
                          )}
                          {p?.workHours && (
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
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
                                className="px-2.5 py-0.5 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-[11px] font-medium"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between">
                          <span className="text-xs font-semibold text-emerald-600">
                            {t.directory.available}
                          </span>
                          <a
                            href="#download"
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:text-[#1D4ED8]"
                          >
                            {t.directory.bookCta}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F8FAFC] p-10 text-center">
                <Briefcase className="w-10 h-10 text-[#60A5FA] mx-auto mb-3" />
                <p className="text-slate-600 max-w-md mx-auto text-sm sm:text-base">
                  {t.directory.empty}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {t.how.title}
            </h2>
            <p className="mt-2 text-slate-600">{t.how.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.how.steps.map((step, i) => (
              <div
                key={step.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-[#DBEAFE] text-[#2563EB] font-extrabold flex items-center justify-center mb-4">
                  0{i + 1}
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Become a Pro */}
        <section id="become-pro" className="py-12 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-[#2563EB] text-white p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-xl shadow-blue-600/15">
            <div className="max-w-xl">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-4">
                {t.pro.badge}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                {t.pro.title}
              </h2>
              <p className="mt-3 text-blue-100 text-sm sm:text-base leading-relaxed">
                {t.pro.desc}
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-blue-50">
                {t.pro.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="shrink-0">
              <a
                href="#download"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-[#F59E0B] text-slate-950 font-bold text-sm sm:text-base hover:bg-amber-400 transition-colors shadow-lg"
              >
                {t.pro.cta}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* App Download */}
        <section id="download" className="py-16 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#DBEAFE] text-[#2563EB] flex items-center justify-center mx-auto mb-5">
            <Smartphone className="w-7 h-7" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {t.app.title}
          </h2>
          <p className="mt-2 text-slate-600">{t.app.subtitle}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <a
              href="#download"
              className="px-6 py-3.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
            >
              {t.app.ios}
            </a>
            <a
              href="#download"
              className="px-6 py-3.5 rounded-xl bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition-colors"
            >
              {t.app.android}
            </a>
          </div>
          <p className="mt-4 text-xs text-slate-400">{t.app.note}</p>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="Allo Rapido"
              width={24}
              height={24}
              className="rounded"
            />
            <span className="font-bold text-slate-800">{t.brand}</span>
            <span>— {t.footer.tagline}</span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href={`${API_URL}/docs`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#2563EB] transition-colors"
            >
              {t.footer.apiLink}
            </a>
            <span>© {new Date().getFullYear()} Allo Rapido. {t.footer.rights}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
