import { useMemo, useState } from "react";
import {
  ArrowRight,
  Building2,
  Calculator,
  Compass,
  Hotel,
  MapPin,
  Search,
  UtensilsCrossed,
} from "lucide-react";
import type {
  AreaSafetyProfile,
  EssentialPlace,
  HostelListing,
  Language,
  NavRoute,
  RoomListing,
  TiffinListing,
} from "../types";
import { getTranslations } from "../i18n/translations";
import { IMG_HERO_CITY } from "../data/demoData";
import { formatDistanceKm, formatINR, getNearbyPlaces } from "../utils/geo";
import { AppImage } from "../components/AppImage";
import { SafetyPanel } from "../components/SafetyPanel";

interface HomePageProps {
  lang: Language;
  rooms: RoomListing[];
  hostels: HostelListing[];
  tiffins: TiffinListing[];
  essentials: EssentialPlace[];
  safetyProfiles: AreaSafetyProfile[];
  reportedIds: Set<string>;
  onNavigate: (route: NavRoute) => void;
  onInspectRoom: (room: RoomListing) => void;
  onInspectHostel: (hostel: HostelListing) => void;
  onInspectTiffin: (tiffin: TiffinListing) => void;
}

const QUICK_LOCALITIES = ["MP Nagar", "Arera Colony", "Indrapuri", "Kolar Road", "Dehradun", "Rishikesh", "Uttarakhand"];

export function HomePage({
  lang,
  rooms,
  hostels,
  tiffins,
  essentials,
  safetyProfiles,
  reportedIds,
  onNavigate,
  onInspectRoom,
  onInspectHostel,
  onInspectTiffin,
}: HomePageProps) {
  const t = getTranslations(lang);
  const [localityInput, setLocalityInput] = useState("");
  const [activeLocality, setActiveLocality] = useState("MP Nagar");

  const handleLocalitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = localityInput.trim();
    if (cleaned) {
      setActiveLocality(cleaned);
    }
  };

  const areaResults = useMemo(() => {
    const q = activeLocality.toLowerCase();
    const matchedRooms = rooms.filter(
      (r) =>
        r.area.toLowerCase().includes(q) ||
        r.city.toLowerCase().includes(q) ||
        r.state.toLowerCase().includes(q) ||
        r.address.toLowerCase().includes(q)
    );
    const matchedHostels = hostels.filter(
      (h) =>
        h.area.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.state.toLowerCase().includes(q) ||
        h.address.toLowerCase().includes(q)
    );
    const matchedTiffins = tiffins.filter(
      (tf) =>
        tf.area.toLowerCase().includes(q) ||
        tf.city.toLowerCase().includes(q) ||
        tf.state.toLowerCase().includes(q) ||
        tf.address.toLowerCase().includes(q)
    );
    const anchorCoords =
      matchedRooms[0]?.coordinates ??
      matchedHostels[0]?.coordinates ??
      matchedTiffins[0]?.coordinates ??
      essentials.find(
        (e) =>
          e.area.toLowerCase().includes(q) ||
          e.city.toLowerCase().includes(q) ||
          (e.state ?? "").toLowerCase().includes(q)
      )?.coordinates ?? { lat: 23.2328, lng: 77.4342 };

    const nearbyEssentials = getNearbyPlaces(anchorCoords, essentials, 6);
    const safetyProfile =
      safetyProfiles.find(
        (sp) =>
          sp.area.toLowerCase().includes(q) || sp.city.toLowerCase().includes(q)
      ) ?? null;

    const reportedCountForArea = [
      ...matchedRooms.map((r) => r.id),
      ...matchedHostels.map((h) => h.id),
      ...matchedTiffins.map((tf) => tf.id),
    ].filter((id) => reportedIds.has(id)).length;

    return {
      rooms: matchedRooms,
      hostels: matchedHostels,
      tiffins: matchedTiffins,
      nearbyEssentials,
      anchorCoords,
      safetyProfile,
      reportedCountForArea,
    };
  }, [activeLocality, rooms, hostels, tiffins, essentials, safetyProfiles, reportedIds]);

  const featureCards: Array<{
    route: NavRoute;
    title: string;
    desc: string;
    icon: typeof Building2;
    surfaceClass: string;
    iconClass: string;
  }> = [
    {
      route: "rooms",
      title: t.home.cards.roomsTitle,
      desc: t.home.cards.roomsDesc,
      icon: Building2,
      surfaceClass: "bg-[#F0F7FF] border-[#CFE4FC] hover:border-[#1D63DC]/50",
      iconClass: "bg-[#1D63DC] text-white",
    },
    {
      route: "hostels",
      title: t.home.cards.hostelsTitle,
      desc: t.home.cards.hostelsDesc,
      icon: Hotel,
      surfaceClass: "bg-[#F0FAF7] border-[#CBEFE3] hover:border-emerald-600/40",
      iconClass: "bg-emerald-600 text-white",
    },
    {
      route: "tiffin",
      title: t.home.cards.tiffinTitle,
      desc: t.home.cards.tiffinDesc,
      icon: UtensilsCrossed,
      surfaceClass: "bg-[#FFF7ED] border-[#FDE2C4] hover:border-amber-600/40",
      iconClass: "bg-amber-600 text-white",
    },
    {
      route: "budget",
      title: t.home.cards.budgetTitle,
      desc: t.home.cards.budgetDesc,
      icon: Calculator,
      surfaceClass: "bg-[#F5F3FF] border-[#E0D9FE] hover:border-indigo-600/40",
      iconClass: "bg-indigo-600 text-white",
    },
    {
      route: "explore",
      title: t.home.cards.exploreTitle,
      desc: t.home.cards.exploreDesc,
      icon: MapPin,
      surfaceClass: "bg-[#F0FAFE] border-[#CBEAF9] hover:border-sky-600/40",
      iconClass: "bg-sky-600 text-white",
    },
    {
      route: "trip",
      title: t.home.cards.tripTitle,
      desc: t.home.cards.tripDesc,
      icon: Compass,
      surfaceClass: "bg-[#FFF1F2] border-[#FCD5D9] hover:border-rose-600/40",
      iconClass: "bg-rose-600 text-white",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
          <p className="text-xs font-semibold text-[#1D63DC] tracking-wide">
            {t.home.heroKicker}
          </p>
          <h1
            className="text-3xl sm:text-4xl font-extrabold text-[#0F2942] leading-[1.15] tracking-tight max-w-2xl"
            style={{ textWrap: "balance" }}
          >
            {t.home.heroTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
            {t.home.heroSubtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate("budget")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D63DC] text-white text-sm font-semibold hover:bg-[#1751B8] transition-colors whitespace-nowrap"
            >
              {t.home.cards.budgetTitle}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("trip")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F4F8FC] border border-[#DCEAF8] text-[#0F2942] text-sm font-semibold hover:bg-[#E8F1FA] transition-colors whitespace-nowrap"
            >
              {t.home.cards.tripTitle}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-slate-200/80 bg-[#EBF3FB] min-h-[240px]">
          <AppImage
            src={IMG_HERO_CITY}
            alt="Bhopal Upper Lake morning skyline"
            fallbackType="place"
            className="w-full h-full lg:h-full"
          />
        </div>
      </section>

      {/* Summary Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-4 px-5 rounded-2xl bg-[#F4F8FC] border border-[#DCEAF8]">
        <div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#0F2942]">
            {rooms.length}
          </div>
          <div className="text-xs text-slate-600 mt-0.5">{t.home.quickStats.rooms}</div>
        </div>
        <div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#0F2942]">
            {hostels.length}
          </div>
          <div className="text-xs text-slate-600 mt-0.5">{t.home.quickStats.hostels}</div>
        </div>
        <div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#0F2942]">
            {tiffins.length}
          </div>
          <div className="text-xs text-slate-600 mt-0.5">{t.home.quickStats.tiffin}</div>
        </div>
        <div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#0F2942]">
            {essentials.length}
          </div>
          <div className="text-xs text-slate-600 mt-0.5">{t.home.quickStats.essentials}</div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#0F2942]">
          {t.home.featuresHeading}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.route}
                type="button"
                onClick={() => onNavigate(card.route)}
                className={`text-left rounded-2xl border p-5 transition-colors flex flex-col justify-between gap-4 ${card.surfaceClass}`}
              >
                <div className="space-y-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.iconClass}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0F2942]">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1">
                      {card.desc}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942]">
                  {lang === "hi" ? "खोलें" : "Open"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Feature 4: Area-wise All-in-One Search */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-[#0F2942]">
            {t.home.allInOneTitle}
          </h2>
          <p className="text-xs text-slate-500">
            {t.common.demoData} · {t.common.approxStraightLine}
          </p>
        </div>

        <form onSubmit={handleLocalitySubmit} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={localityInput}
              onChange={(e) => setLocalityInput(e.target.value)}
              placeholder={t.home.allInOnePlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/30 focus:border-[#1D63DC]"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#0F2942] text-white text-sm font-semibold hover:bg-[#1E3F5E] transition-colors whitespace-nowrap shrink-0"
          >
            {t.home.allInOneBtn}
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-slate-500 mr-1">{t.home.quickLocalities}</span>
          {QUICK_LOCALITIES.map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => {
                setLocalityInput(loc);
                setActiveLocality(loc);
              }}
              className={`px-3 py-1.5 rounded-lg font-medium transition-colors whitespace-nowrap ${
                activeLocality.toLowerCase() === loc.toLowerCase()
                  ? "bg-[#1D63DC] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {loc}
            </button>
          ))}
        </div>

        <div className="pt-2 border-t border-slate-100 space-y-5">
          <h3 className="text-sm font-semibold text-[#0F2942]">
            {t.home.areaResultsTitle}{" "}
            <span className="text-[#1D63DC]">{activeLocality}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Rooms */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-500 flex items-center justify-between">
                <span>{t.home.areaRooms}</span>
                <span className="font-mono tabular-nums">{areaResults.rooms.length}</span>
              </div>
              {areaResults.rooms.length === 0 ? (
                <p className="text-xs text-slate-500 py-3 border-t border-slate-100">
                  {t.common.noResultsTitle}
                </p>
              ) : (
                <div className="divide-y divide-slate-100 border-t border-slate-100">
                  {areaResults.rooms.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => onInspectRoom(r)}
                      className="w-full text-left py-2.5 hover:bg-slate-50/80 transition-colors rounded-lg px-2 -mx-2"
                    >
                      <div className="text-xs font-semibold text-[#0F2942] truncate">
                        {r.title}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                        <span className="font-mono font-medium text-[#1D63DC]">
                          {formatINR(r.monthlyRent)}
                        </span>
                        {t.common.perMonth} · {r.roomType} · {r.furnishing}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Hostels */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-500 flex items-center justify-between">
                <span>{t.home.areaHostels}</span>
                <span className="font-mono tabular-nums">{areaResults.hostels.length}</span>
              </div>
              {areaResults.hostels.length === 0 ? (
                <p className="text-xs text-slate-500 py-3 border-t border-slate-100">
                  {t.common.noResultsTitle}
                </p>
              ) : (
                <div className="divide-y divide-slate-100 border-t border-slate-100">
                  {areaResults.hostels.map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => onInspectHostel(h)}
                      className="w-full text-left py-2.5 hover:bg-slate-50/80 transition-colors rounded-lg px-2 -mx-2"
                    >
                      <div className="text-xs font-semibold text-[#0F2942] truncate">
                        {h.name}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                        <span className="font-mono font-medium text-emerald-700">
                          {formatINR(h.monthlyFee)}
                        </span>
                        {t.common.perMonth} · {h.gender} · {h.mealsIncluded ? "Meals incl." : "No meals"}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Tiffins */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-500 flex items-center justify-between">
                <span>{t.home.areaTiffin}</span>
                <span className="font-mono tabular-nums">{areaResults.tiffins.length}</span>
              </div>
              {areaResults.tiffins.length === 0 ? (
                <p className="text-xs text-slate-500 py-3 border-t border-slate-100">
                  {t.common.noResultsTitle}
                </p>
              ) : (
                <div className="divide-y divide-slate-100 border-t border-slate-100">
                  {areaResults.tiffins.map((tf) => (
                    <button
                      key={tf.id}
                      type="button"
                      onClick={() => onInspectTiffin(tf)}
                      className="w-full text-left py-2.5 hover:bg-slate-50/80 transition-colors rounded-lg px-2 -mx-2"
                    >
                      <div className="text-xs font-semibold text-[#0F2942] truncate">
                        {tf.name}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                        <span className="font-mono font-medium text-amber-700">
                          {formatINR(tf.monthlyPrice)}
                        </span>
                        {t.common.perMonth} · {tf.mealType} · {tf.deliveryAvailable ? "Delivery" : "Dine-in"}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Nearby Essentials */}
          <div className="space-y-2.5 pt-2">
            <h4 className="text-xs font-semibold text-slate-600">
              {t.home.areaNearby}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {areaResults.nearbyEssentials.map(({ place, distanceKm }) => (
                <div
                  key={place.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 px-3.5 py-2.5 text-xs bg-[#FAFCFF]"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-[#0F2942] truncate">
                      {place.name}
                    </div>
                    <div className="text-slate-500 capitalize">
                      {place.category.replace("_", " ")} · {place.area}
                    </div>
                  </div>
                  <span className="font-mono tabular-nums font-medium text-[#1D63DC] shrink-0">
                    ~{formatDistanceKm(distanceKm)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <SafetyPanel
            profile={areaResults.safetyProfile}
            referenceCoords={areaResults.anchorCoords}
            essentials={essentials}
            areaLabel={activeLocality}
            lang={lang}
            reportedCount={areaResults.reportedCountForArea}
          />
        </div>
      </section>
    </div>
  );
}
