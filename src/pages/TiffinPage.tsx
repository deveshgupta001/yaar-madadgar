import { useMemo, useState } from "react";
import { Bookmark, Clock, Flag, Phone, RotateCcw, Search } from "lucide-react";
import type { Language, TiffinListing } from "../types";
import { getTranslations } from "../i18n/translations";
import { formatINR } from "../utils/geo";
import { AppImage } from "../components/AppImage";

interface TiffinPageProps {
  lang: Language;
  tiffins: TiffinListing[];
  savedIds: Set<string>;
  reportedIds: Set<string>;
  onToggleSave: (id: string) => void;
  onInspectTiffin: (tiffin: TiffinListing) => void;
  onReportTiffin: (tiffin: TiffinListing) => void;
}

export function TiffinPage({
  lang,
  tiffins,
  savedIds,
  reportedIds,
  onToggleSave,
  onInspectTiffin,
  onReportTiffin,
}: TiffinPageProps) {
  const t = getTranslations(lang);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [mealType, setMealType] = useState("All");
  const [maxPrice, setMaxPrice] = useState(4000);
  const [deliveryOnly, setDeliveryOnly] = useState(false);

  const cities = useMemo(
    () => Array.from(new Set(tiffins.map((tf) => tf.city))).sort(),
    [tiffins]
  );

  const resetFilters = () => {
    setSearch("");
    setCity("All");
    setMealType("All");
    setMaxPrice(4000);
    setDeliveryOnly(false);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tiffins
      .filter((tf) => {
        if (city !== "All" && tf.city !== city) return false;
        if (mealType !== "All" && tf.mealType !== mealType) return false;
        if (tf.monthlyPrice > maxPrice) return false;
        if (deliveryOnly && !tf.deliveryAvailable) return false;
        if (
          q &&
          !`${tf.name} ${tf.area} ${tf.city} ${tf.state} ${tf.description}`
            .toLowerCase()
            .includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => a.monthlyPrice - b.monthlyPrice);
  }, [tiffins, search, city, mealType, maxPrice, deliveryOnly]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
            {t.tiffin.title}
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">{t.tiffin.subtitle}</p>
        </div>
        <span className="text-xs font-mono tabular-nums text-slate-500">
          {filtered.length} / {tiffins.length} centres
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
              placeholder={t.tiffin.searchPlaceholder}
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
            value={mealType}
            onChange={(e) => setMealType(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0F2942]"
          >
            <option value="All">{t.tiffin.mealType}: All</option>
            <option value="Pure Veg">Pure Veg</option>
            <option value="Jain Option">Jain Option</option>
            <option value="Veg & Non-Veg">Veg &amp; Non-Veg</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200/70">
          <div className="flex flex-wrap items-center gap-6">
            <div className="w-56">
              <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                <span>{t.tiffin.maxPrice}</span>
                <span className="font-mono tabular-nums text-[#0F2942]">
                  {formatINR(maxPrice)}
                </span>
              </div>
              <input
                type="range"
                min={2000}
                max={4000}
                step={100}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-[#1D63DC]"
              />
            </div>

            <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={deliveryOnly}
                onChange={(e) => setDeliveryOnly(e.target.checked)}
                className="rounded border-slate-300 accent-[#1D63DC] w-4 h-4"
              />
              {t.tiffin.deliveryOnly}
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

      {filtered.length === 0 ? (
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
          {filtered.map((tf) => {
            const isSaved = savedIds.has(tf.id);
            const isReported = reportedIds.has(tf.id);
            return (
              <article
                key={tf.id}
                className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-sm hover:shadow-lg hover:border-amber-500/40 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <AppImage
                    src={tf.imageUrl}
                    visualKey={tf.visualKey}
                    alt={tf.name}
                    fallbackType="tiffin"
                    className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-amber-800 px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-sm">
                    {tf.mealType}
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
                        : tf.verificationStatus === "pending_verification"
                        ? t.common.pendingVerification
                        : t.common.unverifiedDemo}
                    </div>
                    <h3 className="text-base font-bold text-[#0F2942] leading-snug">
                      {tf.name}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {tf.area}, {tf.city} · {tf.mealsPerDay}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-baseline gap-0.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1">
                      <span className="text-base font-extrabold font-mono tabular-nums text-amber-800">
                        {formatINR(tf.monthlyPrice)}
                      </span>
                      <span className="text-[11px] font-medium text-amber-800/80">
                        {t.common.perMonth}
                      </span>
                    </span>
                    <span className="text-[11px] font-semibold text-slate-600">
                      {tf.deliveryAvailable ? "Delivery available" : "Dine-in / Pickup"}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{tf.timings}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono tabular-nums">
                      <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{tf.contactPhone}</span>
                    </div>
                  </div>

                  <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onInspectTiffin(tf)}
                      className="px-3.5 py-2 rounded-lg bg-[#0F2942] text-white text-xs font-medium hover:bg-[#1E3F5E] transition-colors"
                    >
                      {t.common.details}
                    </button>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onToggleSave(tf.id)}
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
                        onClick={() => onReportTiffin(tf)}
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
