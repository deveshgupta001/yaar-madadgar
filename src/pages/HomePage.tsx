import { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  Calculator,
  Compass,
  Hotel,
  MapPin,
  Search,
  Sparkles,
  UtensilsCrossed,
  Zap,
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

const QUICK_LOCALITIES = [
  "MP Nagar",
  "Arera Colony",
  "Indrapuri",
  "Kolar Road",
  "Dehradun",
  "Rishikesh",
  "Uttarakhand",
];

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
  const areaSectionRef = useRef<HTMLElement | null>(null);

  const runAreaSearch = (query: string) => {
    const cleaned = query.trim();
    if (cleaned) {
      setActiveLocality(cleaned);
      setLocalityInput(cleaned);
    }
    areaSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLocalitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runAreaSearch(localityInput || activeLocality);
  };

  const uniqueCitiesCount = useMemo(
    () => new Set(rooms.map((r) => r.city)).size,
    [rooms]
  );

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
    countLabel: string;
    icon: typeof Building2;
    surfaceClass: string;
    iconClass: string;
    badgeClass: string;
  }> = [
    {
      route: "rooms",
      title: t.home.cards.roomsTitle,
      desc: t.home.cards.roomsDesc,
      countLabel: `${rooms.length} listings`,
      icon: Building2,
      surfaceClass:
        "bg-white border-slate-200/90 hover:border-[#1565C0]/40 hover:shadow-lg",
      iconClass: "bg-[#1565C0] text-white shadow-sm",
      badgeClass: "bg-[#EFF6FF] text-[#1565C0]",
    },
    {
      route: "hostels",
      title: t.home.cards.hostelsTitle,
      desc: t.home.cards.hostelsDesc,
      countLabel: `${hostels.length} hostels`,
      icon: Hotel,
      surfaceClass:
        "bg-white border-slate-200/90 hover:border-[#00897B]/40 hover:shadow-lg",
      iconClass: "bg-[#00897B] text-white shadow-sm",
      badgeClass: "bg-[#E6F7F5] text-[#00695C]",
    },
    {
      route: "tiffin",
      title: t.home.cards.tiffinTitle,
      desc: t.home.cards.tiffinDesc,
      countLabel: `${tiffins.length} centres`,
      icon: UtensilsCrossed,
      surfaceClass:
        "bg-white border-slate-200/90 hover:border-amber-500/40 hover:shadow-lg",
      iconClass: "bg-amber-600 text-white shadow-sm",
      badgeClass: "bg-amber-50 text-amber-800",
    },
    {
      route: "budget",
      title: t.home.cards.budgetTitle,
      desc: t.home.cards.budgetDesc,
      countLabel: "Under-budget only",
      icon: Calculator,
      surfaceClass:
        "bg-white border-slate-200/90 hover:border-indigo-500/40 hover:shadow-lg",
      iconClass: "bg-indigo-600 text-white shadow-sm",
      badgeClass: "bg-indigo-50 text-indigo-700",
    },
    {
      route: "explore",
      title: t.home.cards.exploreTitle,
      desc: t.home.cards.exploreDesc,
      countLabel: `${essentials.length} map pins`,
      icon: MapPin,
      surfaceClass:
        "bg-white border-slate-200/90 hover:border-sky-500/40 hover:shadow-lg",
      iconClass: "bg-sky-600 text-white shadow-sm",
      badgeClass: "bg-sky-50 text-sky-700",
    },
    {
      route: "trip",
      title: t.home.cards.tripTitle,
      desc: t.home.cards.tripDesc,
      countLabel: "Instant plans",
      icon: Compass,
      surfaceClass:
        "bg-white border-slate-200/90 hover:border-rose-500/40 hover:shadow-lg",
      iconClass: "bg-rose-600 text-white shadow-sm",
      badgeClass: "bg-rose-50 text-rose-700",
    },
  ];

  const heroQuickChips: Array<{
    label: string;
    route: NavRoute;
    icon: typeof Building2;
    chipClass: string;
  }> = [
    {
      label: lang === "hi" ? "रूम" : "Rooms",
      route: "rooms",
      icon: Building2,
      chipClass: "bg-[#EFF6FF] text-[#1565C0] border-[#BFDBFE] hover:bg-[#DBEAFE]",
    },
    {
      label: lang === "hi" ? "हॉस्टल" : "Hostels",
      route: "hostels",
      icon: Hotel,
      chipClass: "bg-[#E6F7F5] text-[#00695C] border-[#B2DFDB] hover:bg-[#CCF0EC]",
    },
    {
      label: lang === "hi" ? "टिफिन" : "Tiffins",
      route: "tiffin",
      icon: UtensilsCrossed,
      chipClass: "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100",
    },
    {
      label: lang === "hi" ? "ज़रूरी जगहें" : "Essentials",
      route: "explore",
      icon: MapPin,
      chipClass: "bg-sky-50 text-sky-800 border-sky-200 hover:bg-sky-100",
    },
    {
      label: lang === "hi" ? "AI ट्रिप प्लानर" : "AI Trip Planner",
      route: "trip",
      icon: Sparkles,
      chipClass: "bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100",
    },
  ];

  return (
    <div className="space-y-10">
      {/* Rich Royal Blue (#1565C0) -> Teal (#00897B) Gradient Hero + Floating Unified Search Bar */}
      <section className="relative mb-16 sm:mb-14">
        <div
          className="relative overflow-hidden rounded-3xl shadow-xl px-6 sm:px-10 pt-8 sm:pt-11 pb-24 sm:pb-24"
          style={{
            background: "linear-gradient(125deg, #1565C0 0%, #0D7A9E 52%, #00897B 100%)",
          }}
        >
          {/* Subtle glassmorphism ambient glow shapes */}
          <div
            className="pointer-events-none absolute -top-20 -right-16 w-72 h-72 rounded-full bg-white/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-1/4 w-64 h-64 rounded-full bg-teal-300/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-1 text-xs font-medium text-white">
                <Zap className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>{t.home.heroKicker}</span>
              </div>

              <h1
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-[1.12] tracking-tight max-w-2xl"
                style={{ textWrap: "balance" }}
              >
                {t.home.heroTitle}
              </h1>

              <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl">
                {t.home.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate("budget")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#1565C0] text-sm font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  {t.home.cards.budgetTitle}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("trip")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/30 text-white text-sm font-semibold hover:bg-white/25 hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4" />
                  {t.home.cards.tripTitle}
                </button>
              </div>

              {/* Quick Stats Glass Bar */}
              <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 px-4 py-2 text-xs font-medium text-white/95 mt-2">
                <span>⚡ {lang === "hi" ? "14 स्मार्ट टूल्स" : "14 Smart Tools"}</span>
                <span aria-hidden="true" className="text-white/50">•</span>
                <span>📍 {uniqueCitiesCount}+ {lang === "hi" ? "शहर" : "Cities"}</span>
                <span aria-hidden="true" className="text-white/50">•</span>
                <span>
                  💰 {lang === "hi" ? "रूम + टिफिन बजट मैचर" : "Room + Tiffin Budget Matcher"}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl p-2 bg-white/15 backdrop-blur-md border border-white/25 shadow-2xl">
                <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-white/10">
                  <AppImage
                    src={IMG_HERO_CITY}
                    alt="Scenic lakeside Indian city skyline at morning light"
                    fallbackType="place"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Elevated Unified Search Bar Overlapping Hero Bottom Edge */}
        <div className="relative z-20 -mt-16 sm:-mt-14 mx-3 sm:mx-8">
          <div className="rounded-2xl bg-white border border-slate-200/80 shadow-[0_18px_45px_-12px_rgba(15,41,66,0.18)] p-4 sm:p-5 space-y-3.5">
            <form onSubmit={handleLocalitySubmit} className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#1565C0] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={localityInput}
                  onChange={(e) => setLocalityInput(e.target.value)}
                  placeholder={
                    lang === "hi"
                      ? "शहर या इलाका खोजें, जैसे: MP Nagar, Bhopal या Uttarakhand"
                      : "Search city or area, e.g., MP Nagar, Bhopal"
                  }
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-[#F8FBFF] text-sm text-[#0F2942] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1565C0]/30 focus:border-[#1565C0] focus:bg-white transition-colors"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1565C0] text-white text-sm font-bold shadow-sm hover:bg-[#1152A0] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
              >
                <Search className="w-4 h-4" />
                {t.common.search}
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-2">
              {heroQuickChips.map((chip) => {
                const Icon = chip.icon;
                return (
                  <button
                    key={chip.route}
                    type="button"
                    onClick={() => onNavigate(chip.route)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all hover:-translate-y-0.5 whitespace-nowrap ${chip.chipClass}`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F2942] tracking-tight">
            {t.home.featuresHeading}
          </h2>
          <span className="text-xs font-medium text-slate-500">
            {rooms.length} rooms · {hostels.length} hostels · {tiffins.length} tiffins · {essentials.length} essentials
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {featureCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.route}
                type="button"
                onClick={() => onNavigate(card.route)}
                className={`group text-left rounded-2xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between gap-4 ${card.surfaceClass}`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105 ${card.iconClass}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold tabular-nums ${card.badgeClass}`}
                    >
                      {card.countLabel}
                    </span>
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
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1565C0] group-hover:gap-2 transition-all">
                  {lang === "hi" ? "खोलें" : "Explore tool"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Feature 4: Area-wise All-in-One Search */}
      <section
        ref={areaSectionRef}
        className="rounded-3xl border border-slate-200/90 bg-white shadow-sm p-5 sm:p-7 space-y-5 scroll-mt-16"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-xl font-extrabold text-[#0F2942]">
              {t.home.allInOneTitle}
            </h2>
            <p className="text-xs text-slate-500">
              {t.common.approxStraightLine}
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-[#EEF6FB] text-[#1565C0] text-xs font-semibold">
            {activeLocality}
          </span>
        </div>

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
              className={`px-3 py-1.5 rounded-full font-semibold transition-all whitespace-nowrap ${
                activeLocality.toLowerCase() === loc.toLowerCase()
                  ? "bg-[#1565C0] text-white shadow-sm"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {loc}
            </button>
          ))}
        </div>

        <div className="pt-3 border-t border-slate-100 space-y-5">
          <h3 className="text-sm font-semibold text-[#0F2942]">
            {t.home.areaResultsTitle}{" "}
            <span className="text-[#00897B] font-bold">{activeLocality}</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Rooms */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-500 flex items-center justify-between">
                <span>{t.home.areaRooms}</span>
                <span className="font-mono tabular-nums bg-[#EFF6FF] text-[#1565C0] px-2 py-0.5 rounded-full">
                  {areaResults.rooms.length}
                </span>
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
                      className="w-full text-left py-2.5 hover:bg-[#F8FBFF] transition-colors rounded-lg px-2 -mx-2"
                    >
                      <div className="text-xs font-semibold text-[#0F2942] truncate">
                        {r.title}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums flex items-center gap-1.5">
                        <span className="font-mono font-semibold text-[#1565C0]">
                          {formatINR(r.monthlyRent)}
                          {t.common.perMonth}
                        </span>
                        <span>·</span>
                        <span>{r.roomType}</span>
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
                <span className="font-mono tabular-nums bg-[#E6F7F5] text-[#00695C] px-2 py-0.5 rounded-full">
                  {areaResults.hostels.length}
                </span>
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
                      className="w-full text-left py-2.5 hover:bg-[#F3FBF9] transition-colors rounded-lg px-2 -mx-2"
                    >
                      <div className="text-xs font-semibold text-[#0F2942] truncate">
                        {h.name}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums flex items-center gap-1.5">
                        <span className="font-mono font-semibold text-[#00897B]">
                          {formatINR(h.monthlyFee)}
                          {t.common.perMonth}
                        </span>
                        <span>·</span>
                        <span>{h.gender}</span>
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
                <span className="font-mono tabular-nums bg-amber-50 text-amber-800 px-2 py-0.5 rounded-full">
                  {areaResults.tiffins.length}
                </span>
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
                      className="w-full text-left py-2.5 hover:bg-amber-50/50 transition-colors rounded-lg px-2 -mx-2"
                    >
                      <div className="text-xs font-semibold text-[#0F2942] truncate">
                        {tf.name}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums flex items-center gap-1.5">
                        <span className="font-mono font-semibold text-amber-700">
                          {formatINR(tf.monthlyPrice)}
                          {t.common.perMonth}
                        </span>
                        <span>·</span>
                        <span>{tf.mealType}</span>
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
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 px-3.5 py-2.5 text-xs bg-[#FAFCFF] hover:border-[#1565C0]/30 hover:shadow-sm transition-all"
                >
                  <div className="min-w-0">
                    <div className="font-semibold text-[#0F2942] truncate">
                      {place.name}
                    </div>
                    <div className="text-slate-500 capitalize">
                      {place.category.replace("_", " ")} · {place.area}
                    </div>
                  </div>
                  <span className="font-mono tabular-nums font-semibold text-[#1565C0] bg-[#EFF6FF] px-2 py-0.5 rounded-full shrink-0">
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
