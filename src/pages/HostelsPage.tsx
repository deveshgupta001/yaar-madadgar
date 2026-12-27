import { useMemo, useState } from "react";
import { Bookmark, Flag, Phone, RotateCcw, Search } from "lucide-react";
import type { HostelListing, Language } from "../types";
import { getTranslations } from "../i18n/translations";
import { formatINR } from "../utils/geo";
import { AppImage } from "../components/AppImage";

interface HostelsPageProps {
  lang: Language;
  hostels: HostelListing[];
  savedIds: Set<string>;
  reportedIds: Set<string>;
  onToggleSave: (id: string) => void;
  onInspectHostel: (hostel: HostelListing) => void;
  onReportHostel: (hostel: HostelListing) => void;
}

export function HostelsPage({
  lang,
  hostels,
  savedIds,
  reportedIds,
  onToggleSave,
  onInspectHostel,
  onReportHostel,
}: HostelsPageProps) {
  const t = getTranslations(lang);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [gender, setGender] = useState("All");
  const [maxFee, setMaxFee] = useState(12000);
  const [mealsOnly, setMealsOnly] = useState(false);

  const cities = useMemo(
    () => Array.from(new Set(hostels.map((h) => h.city))).sort(),
    [hostels]
  );

  const resetFilters = () => {
    setSearch("");
    setCity("All");
    setGender("All");
    setMaxFee(12000);
    setMealsOnly(false);
  };

  const filteredHostels = useMemo(() => {
    const q = search.trim().toLowerCase();
    return hostels
      .filter((h) => {
        if (city !== "All" && h.city !== city) return false;
        if (gender !== "All" && h.gender !== gender) return false;
        if (h.monthlyFee > maxFee) return false;
        if (mealsOnly && !h.mealsIncluded) return false;
        if (
          q &&
          !`${h.name} ${h.area} ${h.city} ${h.state} ${h.address}`.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => a.monthlyFee - b.monthlyFee);
  }, [hostels, search, city, gender, maxFee, mealsOnly]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
            {t.hostels.title}
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">{t.hostels.subtitle}</p>
        </div>
        <span className="text-xs font-mono tabular-nums text-slate-500">
          {filteredHostels.length} / {hostels.length} hostels
        </span>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative md:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.hostels.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/30"
            />
          </div>

          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0F2942]"
          >
            <option value="All">{t.common.allCities}</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0F2942]"
          >
            <option value="All">{t.hostels.gender}: All</option>
            <option value="Boys">Boys</option>
            <option value="Girls">Girls</option>
            <option value="Co-ed">Co-ed</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200/70">
          <div className="flex flex-wrap items-center gap-6">
            <div className="w-56">
              <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                <span>{t.hostels.maxFee}</span>
                <span className="font-mono tabular-nums text-[#0F2942]">
                  {formatINR(maxFee)}
                </span>
              </div>
              <input
                type="range"
                min={4500}
                max={12000}
                step={500}
                value={maxFee}
                onChange={(e) => setMaxFee(Number(e.target.value))}
                className="w-full accent-[#1D63DC]"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={mealsOnly}
                onChange={(e) => setMealsOnly(e.target.checked)}
                className="rounded border-slate-300 accent-[#1D63DC] w-4 h-4"
              />
              {t.hostels.mealsOnly}
            </label>
          </div>

          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0F2942]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.common.resetFilters}
          </button>
        </div>
      </div>

      {filteredHostels.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-10 text-center space-y-3">
          <h3 className="text-base font-semibold text-[#0F2942]">
            {t.common.noResultsTitle}
          </h3>
          <p className="text-sm text-slate-500">{t.common.noResultsHint}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl bg-[#1D63DC] text-white text-xs font-semibold"
          >
            {t.common.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredHostels.map((hostel) => {
            const isSaved = savedIds.has(hostel.id);
            const isReported = reportedIds.has(hostel.id);
            return (
              <article
                key={hostel.id}
                className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-sm hover:shadow-lg hover:border-[#00897B]/40 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <AppImage
                    src={hostel.imageUrl}
                    visualKey={hostel.visualKey}
                    alt={hostel.name}
                    fallbackType="hostel"
                    className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-[#00695C] px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-sm">
                    {hostel.gender} · {hostel.sharingType}
                  </span>
                  <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm border border-amber-200/80 text-amber-800 px-2 py-0.5 rounded-full text-[10px] font-semibold">
                    {t.common.demoData}
                  </span>
                </div>
                <div className="flex-1 flex flex-col p-4 sm:p-5 space-y-3">
                  <div className="space-y-1">
                    <div className="text-[11px] text-slate-500">
                      {isReported
                        ? t.common.communityReported
                        : hostel.verificationStatus === "pending_verification"
                        ? t.common.pendingVerification
                        : t.common.unverifiedDemo}
                    </div>
                    <h3 className="text-base font-bold text-[#0F2942] leading-snug">
                      {hostel.name}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {hostel.area}, {hostel.city}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-baseline gap-0.5 rounded-full bg-[#E6F7F5] border border-[#B2DFDB] px-3 py-1">
                      <span className="text-base font-extrabold font-mono tabular-nums text-[#00695C]">
                        {formatINR(hostel.monthlyFee)}
                      </span>
                      <span className="text-[11px] font-medium text-[#00695C]/80">
                        {t.common.perMonth}
                      </span>
                    </span>
                    <span className="text-[11px] font-semibold text-[#00897B]">
                      {hostel.mealsIncluded ? "Meals included" : "Meals separate"}
                    </span>
                  </div>

                  <div className="text-xs text-slate-500 flex items-center gap-1.5 font-mono tabular-nums">
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{hostel.contactPhone}</span>
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-2">
                    {hostel.facilities.join(" · ")}
                  </p>

                  <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onInspectHostel(hostel)}
                      className="px-3.5 py-2 rounded-lg bg-[#0F2942] text-white text-xs font-medium hover:bg-[#1E3F5E] transition-colors"
                    >
                      {t.common.details}
                    </button>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onToggleSave(hostel.id)}
                        aria-label={isSaved ? t.common.saved : t.common.save}
                        className={`p-2 rounded-lg border transition-colors ${
                          isSaved
                            ? "bg-[#1D63DC] border-[#1D63DC] text-white"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onReportHostel(hostel)}
                        aria-label={t.common.reportOutdated}
                        className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-amber-700 hover:bg-amber-50 transition-colors"
                      >
                        <Flag className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
