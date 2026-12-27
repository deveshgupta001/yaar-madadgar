import { useMemo, useState } from "react";
import { Calculator, Info } from "lucide-react";
import type { HostelListing, Language, RoomListing, TiffinListing } from "../types";
import { getTranslations } from "../i18n/translations";
import { formatDistanceKm, formatINR, haversineKm } from "../utils/geo";

interface BudgetPageProps {
  lang: Language;
  rooms: RoomListing[];
  tiffins: TiffinListing[];
  hostels: HostelListing[];
  onInspectRoom: (room: RoomListing) => void;
  onInspectHostel: (hostel: HostelListing) => void;
  onInspectTiffin: (tiffin: TiffinListing) => void;
}

export function BudgetPage({
  lang,
  rooms,
  tiffins,
  hostels,
  onInspectRoom,
  onInspectHostel,
  onInspectTiffin,
}: BudgetPageProps) {
  const t = getTranslations(lang);
  const [budgetInput, setBudgetInput] = useState("7500");
  const [activeBudget, setActiveBudget] = useState<number>(7500);
  const [city, setCity] = useState("Bhopal");
  const [deliveryOnly, setDeliveryOnly] = useState(false);
  const [error, setError] = useState("");

  const cities = useMemo(
    () => Array.from(new Set(rooms.map((r) => r.city))).sort(),
    [rooms]
  );

  const handleMatch = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(budgetInput);
    if (!Number.isFinite(numeric) || numeric < 1500 || numeric > 100000) {
      setError(t.budget.validationError);
      return;
    }
    setError("");
    setActiveBudget(Math.floor(numeric));
  };

  const results = useMemo(() => {
    const cityRooms = city === "All" ? rooms : rooms.filter((r) => r.city === city);
    const cityTiffins = (
      city === "All" ? tiffins : tiffins.filter((tf) => tf.city === city)
    ).filter((tf) => (!deliveryOnly ? true : tf.deliveryAvailable));
    const cityHostels =
      city === "All" ? hostels : hostels.filter((h) => h.city === city);

    const combos: Array<{
      room: RoomListing;
      tiffin: TiffinListing;
      totalCost: number;
      remaining: number;
      distanceKm: number;
    }> = [];

    for (const room of cityRooms) {
      for (const tiffin of cityTiffins) {
        if (room.city !== tiffin.city) continue;
        const totalCost = room.monthlyRent + tiffin.monthlyPrice;
        // Strict guarantee: NEVER exceed the entered monthly budget
        if (totalCost <= activeBudget) {
          combos.push({
            room,
            tiffin,
            totalCost,
            remaining: activeBudget - totalCost,
            distanceKm: haversineKm(room.coordinates, tiffin.coordinates),
          });
        }
      }
    }

    combos.sort((a, b) => {
      if (a.distanceKm !== b.distanceKm) return a.distanceKm - b.distanceKm;
      return a.totalCost - b.totalCost;
    });

    const matchedHostels = cityHostels
      .filter((h) => h.monthlyFee <= activeBudget)
      .map((hostel) => ({
        hostel,
        totalCost: hostel.monthlyFee,
        remaining: activeBudget - hostel.monthlyFee,
      }))
      .sort((a, b) => a.totalCost - b.totalCost);

    return {
      combos: combos.slice(0, 8),
      hostels: matchedHostels,
    };
  }, [rooms, tiffins, hostels, activeBudget, city, deliveryOnly]);

  const noMatches = results.combos.length === 0 && results.hostels.length === 0;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
          {t.budget.title}
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl">{t.budget.subtitle}</p>
      </div>

      <form
        onSubmit={handleMatch}
        className="rounded-2xl border border-[#CFE4FC] bg-[#F4F8FC] p-5 sm:p-6 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-[#0F2942] mb-1.5">
              {t.budget.monthlyBudgetLabel}
            </label>
            <input
              type="number"
              min={1500}
              max={100000}
              step={100}
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-base font-mono tabular-nums font-semibold text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/30"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F2942] mb-1.5">
              {t.budget.preferredCity}
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0F2942]"
            >
              <option value="All">{t.common.allCities}</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D63DC] text-white text-sm font-semibold hover:bg-[#1751B8] transition-colors h-[44px]"
          >
            <Calculator className="w-4 h-4" />
            {t.budget.calculateBtn}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={deliveryOnly}
              onChange={(e) => setDeliveryOnly(e.target.checked)}
              className="rounded border-slate-300 accent-[#1D63DC] w-4 h-4"
            />
            {t.budget.deliveryPref}
          </label>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {[5500, 7500, 9000, 11000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => {
                  setBudgetInput(String(preset));
                  setActiveBudget(preset);
                  setError("");
                }}
                className={`px-2.5 py-1 rounded-lg font-mono tabular-nums font-medium transition-colors ${
                  activeBudget === preset
                    ? "bg-[#0F2942] text-white"
                    : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {formatINR(preset)}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="text-xs font-medium text-red-600">{error}</p>}
      </form>

      <div className="flex items-start gap-2 text-xs text-slate-500">
        <Info className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
        <span>
          {t.budget.disclaimer} ({t.common.demoData})
        </span>
      </div>

      {noMatches ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center space-y-2">
          <h3 className="text-base font-semibold text-[#0F2942]">
            {t.budget.noMatchTitle}
          </h3>
          <p className="text-sm text-slate-500">{t.budget.noMatchHint}</p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Room + Tiffin Combos */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0F2942]">
                {t.budget.combosHeading}
              </h2>
              <span className="text-xs font-mono tabular-nums text-slate-500">
                Budget cap: {formatINR(activeBudget)}
              </span>
            </div>

            {results.combos.length === 0 ? (
              <p className="text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-4">
                No Room + Tiffin pair fits under {formatINR(activeBudget)} for the current filters.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.combos.map(({ room, tiffin, totalCost, remaining, distanceKm }) => (
                  <div
                    key={`${room.id}-${tiffin.id}`}
                    className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm hover:shadow-md hover:border-[#1565C0]/40 hover:-translate-y-0.5 transition-all duration-200 space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-slate-100">
                        <div>
                          <span className="text-xs text-slate-500 block">
                            {t.budget.estimatedTotal}
                          </span>
                          <span className="text-xl font-bold font-mono tabular-nums text-[#0F2942]">
                            {formatINR(totalCost)}
                          </span>
                          <span className="text-xs text-slate-500">{t.common.perMonth}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-xs text-emerald-700 font-medium block">
                            {t.budget.remaining}
                          </span>
                          <span className="text-base font-bold font-mono tabular-nums text-emerald-700">
                            {formatINR(remaining)}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onInspectRoom(room)}
                        className="w-full text-left flex items-center justify-between gap-3 py-1 hover:text-[#1D63DC] transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold truncate">{room.title}</div>
                          <div className="text-[11px] text-slate-500">
                            {room.area}, {room.city} · {room.roomType}
                          </div>
                        </div>
                        <span className="font-mono tabular-nums text-xs font-semibold shrink-0">
                          {formatINR(room.monthlyRent)}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onInspectTiffin(tiffin)}
                        className="w-full text-left flex items-center justify-between gap-3 py-1 hover:text-[#1D63DC] transition-colors"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold truncate">{tiffin.name}</div>
                          <div className="text-[11px] text-slate-500">
                            {tiffin.area} · {tiffin.mealType} ·{" "}
                            {tiffin.deliveryAvailable ? "Delivery" : "Dine-in"}
                          </div>
                        </div>
                        <span className="font-mono tabular-nums text-xs font-semibold shrink-0">
                          {formatINR(tiffin.monthlyPrice)}
                        </span>
                      </button>
                    </div>

                    <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-100">
                      Room-to-tiffin gap: ~{formatDistanceKm(distanceKm)} ({t.common.approxStraightLine})
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Hostels */}
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#0F2942]">
              {t.budget.hostelsHeading}
            </h2>
            {results.hostels.length === 0 ? (
              <p className="text-sm text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-4">
                No hostel option fits under {formatINR(activeBudget)}.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.hostels.map(({ hostel, totalCost, remaining }) => (
                  <button
                    key={hostel.id}
                    type="button"
                    onClick={() => onInspectHostel(hostel)}
                    className="text-left rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm hover:shadow-md hover:border-[#00897B]/40 hover:-translate-y-0.5 transition-all duration-200 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold text-[#0F2942]">
                          {hostel.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {hostel.area}, {hostel.city} · {hostel.gender} · {hostel.sharingType}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-baseline justify-between gap-2 pt-2 border-t border-slate-100 text-xs">
                      <span className="font-mono tabular-nums font-bold text-[#0F2942] text-base">
                        {formatINR(totalCost)}
                        <span className="text-xs font-normal text-slate-500">
                          {t.common.perMonth}
                        </span>
                      </span>
                      <span className="font-mono tabular-nums font-semibold text-emerald-700">
                        +{formatINR(remaining)} left
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {hostel.mealsIncluded ? "Meals included" : "Meals separate (add tiffin cost)"}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
