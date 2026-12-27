import { useState } from "react";
import { AlertCircle, Compass, Info, Loader2 } from "lucide-react";
import type { Language, TripPlanResult } from "../types";
import { getTranslations } from "../i18n/translations";
import { formatINR } from "../utils/geo";
import { generateSmartItinerary } from "../utils/smartTripPlanner";

interface TripPlannerPageProps {
  lang: Language;
}

const QUICK_TRIPS = [
  { label: "Bhopal · ₹3,000 · 2d", dest: "Bhopal", budget: "3000", days: "2" },
  { label: "Uttarakhand · ₹6,500 · 3d", dest: "Uttarakhand", budget: "6500", days: "3" },
  { label: "Jaipur · ₹4,500 · 2d", dest: "Jaipur", budget: "4500", days: "2" },
  { label: "Delhi · ₹3,500 · 2d", dest: "Delhi", budget: "3500", days: "2" },
  { label: "Mumbai · ₹5,500 · 2d", dest: "Mumbai", budget: "5500", days: "2" },
];

export function TripPlannerPage({ lang }: TripPlannerPageProps) {
  const t = getTranslations(lang);
  const [destination, setDestination] = useState("Bhopal");
  const [budget, setBudget] = useState("3000");
  const [days, setDays] = useState("2");
  const [travelStyle, setTravelStyle] = useState("budget-friendly student trip");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [plan, setPlan] = useState<TripPlanResult | null>(null);
  const [plannerSource, setPlannerSource] = useState<string>("");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanDest = destination.trim();
    const numericBudget = Number(budget);
    const numericDays = Math.floor(Number(days));

    if (cleanDest.length < 2) {
      setError(
        lang === "hi"
          ? "कृपया एक मान्य शहर या गंतव्य दर्ज करें।"
          : "Please enter a valid destination city or region."
      );
      return;
    }
    if (!Number.isFinite(numericBudget) || numericBudget < 500 || numericBudget > 500000) {
      setError(
        lang === "hi"
          ? "कृपया ₹500 से ₹5,00,000 के बीच वैध बजट दर्ज करें।"
          : "Please enter a valid budget between ₹500 and ₹5,00,000."
      );
      return;
    }
    if (!Number.isInteger(numericDays) || numericDays < 1 || numericDays > 14) {
      setError(
        lang === "hi"
          ? "यात्रा के दिन 1 से 14 के बीच होने चाहिए।"
          : "Travel days must be between 1 and 14."
      );
      return;
    }

    setLoading(true);

    // 3-second abort timeout guarantees instant fallback — never stuck loading forever
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 3000);

    try {
      const response = await fetch("/api/trip-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          destination: cleanDest,
          budget: numericBudget,
          days: numericDays,
          travelStyle,
          language: lang,
        }),
      });

      const payload = (await response.json()) as {
        plan?: TripPlanResult;
        model?: string;
        source?: string;
      };

      if (response.ok && payload.plan) {
        setPlan(payload.plan);
        setPlannerSource(payload.model || "Smart Planner");
        return;
      }

      // Non-OK response -> instant smart built-in fallback
      const fallback = generateSmartItinerary({
        destination: cleanDest,
        budget: numericBudget,
        days: numericDays,
        travelStyle,
        language: lang,
      });
      setPlan(fallback);
      setPlannerSource("Smart Planner (Instant)");
    } catch {
      // Timeout or network unreachable -> instant smart built-in fallback
      const fallback = generateSmartItinerary({
        destination: cleanDest,
        budget: numericBudget,
        days: numericDays,
        travelStyle,
        language: lang,
      });
      setPlan(fallback);
      setPlannerSource("Smart Planner (Instant)");
    } finally {
      window.clearTimeout(timer);
      setLoading(false);
    }
  };

  const breakdownEntries = plan
    ? [
        { label: lang === "hi" ? "ठहरना (Stay)" : "Stay", value: plan.budgetBreakdown.stay, color: "#1D63DC" },
        { label: lang === "hi" ? "भोजन (Food)" : "Food", value: plan.budgetBreakdown.food, color: "#D97706" },
        { label: lang === "hi" ? "स्थानीय परिवहन" : "Local Transport", value: plan.budgetBreakdown.localTransport, color: "#059669" },
        { label: lang === "hi" ? "टिकट व गतिविधियाँ" : "Tickets & Activities", value: plan.budgetBreakdown.entryTicketsAndActivities, color: "#7C3AED" },
        { label: lang === "hi" ? "आपातकालीन बफर" : "Buffer", value: plan.budgetBreakdown.buffer, color: "#64748B" },
      ]
    : [];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
          {t.trip.title}
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl">
          {lang === "hi"
            ? "कोई भी शहर (भोपाल, इंदौर, जयपुर, दिल्ली, मुंबई, उत्तराखंड आदि) और बजट दर्ज करें — लाइव Gemini API उपलब्ध न होने पर भी तुरंत स्मार्ट यात्रा योजना पाएँ।"
            : "Enter any city (Bhopal, Indore, Jaipur, Delhi, Mumbai, Uttarakhand, etc.) and budget. Automatically uses our instant Smart Planner if Gemini API is unavailable or exceeds 3 seconds."}
        </p>
      </div>

      <form
        onSubmit={handleGenerate}
        className="rounded-2xl border border-[#CFE4FC] bg-[#F4F8FC] p-5 sm:p-6 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#0F2942] mb-1.5">
              {t.trip.destinationLabel}
            </label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g., Bhopal, Uttarakhand, Jaipur, Delhi, Mumbai"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/30"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F2942] mb-1.5">
              {t.trip.budgetLabel}
            </label>
            <input
              type="number"
              min={500}
              max={500000}
              step={100}
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono tabular-nums font-semibold text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/30"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F2942] mb-1.5">
              {t.trip.daysLabel}
            </label>
            <input
              type="number"
              min={1}
              max={14}
              value={days}
              onChange={(e) => setDays(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono tabular-nums font-semibold text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/30"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#0F2942] mb-1.5">
              {t.trip.styleLabel}
            </label>
            <select
              value={travelStyle}
              onChange={(e) => setTravelStyle(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0F2942]"
            >
              <option value="budget-friendly student trip">Budget Student</option>
              <option value="family relaxed sightseeing">Family Sightseeing</option>
              <option value="solo backpacker">Solo Backpacker</option>
              <option value="heritage and food focused">Heritage &amp; Food</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_TRIPS.map((qt) => (
              <button
                key={qt.label}
                type="button"
                onClick={() => {
                  setDestination(qt.dest);
                  setBudget(qt.budget);
                  setDays(qt.days);
                }}
                className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white border border-slate-200 text-[#0F2942] hover:border-[#1D63DC] hover:text-[#1D63DC] transition-colors whitespace-nowrap"
              >
                {qt.label}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D63DC] text-white text-sm font-semibold hover:bg-[#1751B8] transition-colors disabled:opacity-60 whitespace-nowrap"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {t.trip.generatingBtn}
              </>
            ) : (
              <>
                <Compass className="w-4 h-4" />
                {t.trip.generateBtn}
              </>
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <div>{error}</div>
        </div>
      )}

      {plan && !loading && (
        <div className="space-y-6">
          {/* Disclaimer */}
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
            <Info className="w-4 h-4 mt-0.5 shrink-0 text-amber-700" />
            <div>
              <span className="font-semibold">{t.trip.confirmationBanner}</span>{" "}
              <span>{plan.confirmationNote}</span>
            </div>
          </div>

          {/* Summary Header */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <div className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
                  <span>
                    {plan.totalDays} {plan.totalDays === 1 ? "day" : "days"} · {plan.destination}
                  </span>
                  {plannerSource && (
                    <span className="bg-[#EBF3FB] text-[#1D63DC] px-2 py-0.5 rounded-full text-[11px] font-semibold">
                      {plannerSource}
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-bold text-[#0F2942]">
                  {plan.destination} — {plan.totalDays}-Day Plan
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{plan.summary}</p>
              </div>
              <div className="flex gap-6 bg-[#F4F8FC] border border-[#DCEAF8] rounded-xl px-4 py-3 shrink-0">
                <div>
                  <div className="text-[11px] text-slate-500">Est. Total</div>
                  <div className="text-lg font-bold font-mono tabular-nums text-[#0F2942]">
                    {formatINR(plan.estimatedTotalCost)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500">Remaining</div>
                  <div
                    className={`text-lg font-bold font-mono tabular-nums ${
                      plan.remainingBudget >= 0 ? "text-emerald-700" : "text-red-600"
                    }`}
                  >
                    {formatINR(plan.remainingBudget)}
                  </div>
                </div>
              </div>
            </div>

            {/* Budget Breakdown Bars */}
            <div className="pt-3 border-t border-slate-100 space-y-3">
              <h3 className="text-sm font-semibold text-[#0F2942]">
                {t.trip.budgetBreakdown}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {breakdownEntries.map((item) => {
                  const pct =
                    plan.totalBudget > 0
                      ? Math.min(100, Math.round((item.value / plan.totalBudget) * 100))
                      : 0;
                  return (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-200/80 p-3 space-y-1.5"
                    >
                      <div className="text-[11px] text-slate-500 truncate">
                        {item.label}
                      </div>
                      <div className="text-sm font-bold font-mono tabular-nums text-[#0F2942]">
                        {formatINR(item.value)}
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${pct}%`, backgroundColor: item.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {plan.transportTips.length > 0 && (
              <div className="pt-3 border-t border-slate-100 space-y-1.5">
                <h3 className="text-sm font-semibold text-[#0F2942]">
                  {t.trip.transportTips}
                </h3>
                <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
                  {plan.transportTips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Day-wise Cards */}
          <div className="space-y-4">
            {plan.days.map((day) => (
              <section
                key={day.dayNumber}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 bg-[#F8FAFC] border-b border-slate-100">
                  <h3 className="text-base font-bold text-[#0F2942]">
                    {t.trip.dayPrefix} {day.dayNumber}: {day.title}
                  </h3>
                  <span className="text-xs font-mono tabular-nums font-semibold text-[#1D63DC]">
                    Est. {formatINR(day.dayEstimatedCost)}
                  </span>
                </div>

                <div className="p-5 space-y-4">
                  <div className="divide-y divide-slate-100">
                    {day.schedule.map((item, idx) => (
                      <div
                        key={idx}
                        className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                      >
                        <div className="space-y-0.5 max-w-2xl">
                          <div className="text-xs font-semibold text-[#1D63DC]">
                            {item.timeSlot} · {item.location}
                          </div>
                          <div className="text-sm font-semibold text-[#0F2942]">
                            {item.activity}
                          </div>
                          <div className="text-xs text-slate-600">
                            Transport: {item.transport} · {item.notes}
                          </div>
                        </div>
                        <span className="font-mono tabular-nums text-xs font-semibold text-[#0F2942] shrink-0">
                          {formatINR(item.estimatedCost)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {day.foodSuggestions.length > 0 && (
                    <div className="pt-3 border-t border-slate-100">
                      <h4 className="text-xs font-semibold text-slate-600 mb-2">
                        {t.trip.foodSuggestions}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {day.foodSuggestions.map((f, idx) => (
                          <div
                            key={idx}
                            className="rounded-xl bg-[#FFFBEB]/60 border border-amber-200/70 px-3 py-2 text-xs flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="font-semibold text-[#0F2942]">{f.meal}</div>
                              <div className="text-slate-600 truncate">{f.suggestion}</div>
                            </div>
                            <span className="font-mono tabular-nums font-semibold text-amber-800 shrink-0">
                              {formatINR(f.estimatedCost)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
