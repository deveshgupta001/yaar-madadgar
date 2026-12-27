import { useMemo, useState } from "react";
import { Bookmark, Columns2, Flag, RotateCcw, Search } from "lucide-react";
import type { Language, RoomListing } from "../types";
import { getTranslations } from "../i18n/translations";
import { ALL_FACILITIES } from "../data/demoData";
import { formatINR } from "../utils/geo";
import { AppImage } from "../components/AppImage";

interface RoomsPageProps {
  lang: Language;
  rooms: RoomListing[];
  savedIds: Set<string>;
  reportedIds: Set<string>;
  compareIds: string[];
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onClearCompare: () => void;
  onOpenCompare: () => void;
  onInspectRoom: (room: RoomListing) => void;
  onReportRoom: (room: RoomListing) => void;
}

export function RoomsPage({
  lang,
  rooms,
  savedIds,
  reportedIds,
  compareIds,
  onToggleSave,
  onToggleCompare,
  onClearCompare,
  onOpenCompare,
  onInspectRoom,
  onReportRoom,
}: RoomsPageProps) {
  const t = getTranslations(lang);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("All");
  const [area, setArea] = useState("All");
  const [maxRent, setMaxRent] = useState(12000);
  const [roomType, setRoomType] = useState("All");
  const [furnishing, setFurnishing] = useState("All");
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<"rent_asc" | "rent_desc" | "updated">("rent_asc");

  const cities = useMemo(
    () => Array.from(new Set(rooms.map((r) => r.city))).sort(),
    [rooms]
  );

  const areas = useMemo(() => {
    const base = city === "All" ? rooms : rooms.filter((r) => r.city === city);
    return Array.from(new Set(base.map((r) => r.area))).sort();
  }, [rooms, city]);

  const toggleFacility = (fac: string) => {
    setSelectedFacilities((prev) =>
      prev.includes(fac) ? prev.filter((item) => item !== fac) : [...prev, fac]
    );
  };

  const resetFilters = () => {
    setSearch("");
    setCity("All");
    setArea("All");
    setMaxRent(12000);
    setRoomType("All");
    setFurnishing("All");
    setSelectedFacilities([]);
    setSortBy("rent_asc");
  };

  const filteredRooms = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = rooms.filter((r) => {
      if (city !== "All" && r.city !== city) return false;
      if (area !== "All" && r.area !== area) return false;
      if (r.monthlyRent > maxRent) return false;
      if (roomType !== "All" && r.roomType !== roomType) return false;
      if (furnishing !== "All" && r.furnishing !== furnishing) return false;
      if (
        selectedFacilities.length > 0 &&
        !selectedFacilities.every((f) => r.facilities.includes(f))
      ) {
        return false;
      }
      if (
        q &&
        !`${r.title} ${r.area} ${r.city} ${r.state} ${r.address} ${r.description}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });

    return list.sort((a, b) => {
      if (sortBy === "rent_asc") return a.monthlyRent - b.monthlyRent;
      if (sortBy === "rent_desc") return b.monthlyRent - a.monthlyRent;
      return b.lastUpdated.localeCompare(a.lastUpdated);
    });
  }, [rooms, search, city, area, maxRent, roomType, furnishing, selectedFacilities, sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
            {t.rooms.title}
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">{t.rooms.subtitle}</p>
        </div>
        <span className="text-xs font-mono tabular-nums text-slate-500">
          {filteredRooms.length} / {rooms.length} listings
        </span>
      </div>

      {/* Filters */}
      <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative md:col-span-2 lg:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t.rooms.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/30 focus:border-[#1D63DC]"
            />
          </div>

          <select
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setArea("All");
            }}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/30"
          >
            <option value="All">{t.common.allCities}</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/30"
          >
            <option value="All">{t.common.allAreas}</option>
            {areas.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
          <div>
            <div className="flex justify-between text-xs font-medium text-slate-600 mb-1.5">
              <span>{t.rooms.maxRent}</span>
              <span className="font-mono tabular-nums text-[#0F2942]">
                {formatINR(maxRent)}
              </span>
            </div>
            <input
              type="range"
              min={2500}
              max={12000}
              step={500}
              value={maxRent}
              onChange={(e) => setMaxRent(Number(e.target.value))}
              className="w-full accent-[#1D63DC]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              {t.rooms.roomType}
            </label>
            <select
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F2942]"
            >
              <option value="All">All Types</option>
              <option value="Single Room">Single Room</option>
              <option value="Shared Room">Shared Room</option>
              <option value="1 RK">1 RK</option>
              <option value="1 BHK">1 BHK</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              {t.rooms.furnishing}
            </label>
            <select
              value={furnishing}
              onChange={(e) => setFurnishing(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F2942]"
            >
              <option value="All">Any Furnishing</option>
              <option value="Furnished">Furnished</option>
              <option value="Semi-Furnished">Semi-Furnished</option>
              <option value="Unfurnished">Unfurnished</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              {t.rooms.sortBy}
            </label>
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "rent_asc" | "rent_desc" | "updated")
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-[#0F2942]"
            >
              <option value="rent_asc">{t.rooms.sortRentLow}</option>
              <option value="rent_desc">{t.rooms.sortRentHigh}</option>
              <option value="updated">{t.rooms.sortUpdated}</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200/70">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-slate-500 mr-1">
              {t.rooms.facilitiesFilter}:
            </span>
            {ALL_FACILITIES.slice(0, 7).map((fac) => {
              const active = selectedFacilities.includes(fac);
              return (
                <button
                  key={fac}
                  type="button"
                  onClick={() => toggleFacility(fac)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "bg-[#1D63DC] text-white"
                      : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {fac}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0F2942] whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.common.resetFilters}
          </button>
        </div>
      </div>

      {/* Compare Tray */}
      {compareIds.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#EBF3FB] border border-[#CFE4FC] px-4 py-3">
          <div className="text-xs sm:text-sm text-[#0F2942]">
            <span className="font-semibold">{t.rooms.compareTray}:</span>{" "}
            <span className="font-mono tabular-nums font-bold">
              {compareIds.length} / 3
            </span>{" "}
            <span className="text-slate-600">
              {compareIds.length < 2
                ? lang === "hi"
                  ? "(तुलना के लिए कम से कम 2 रूम चुनें)"
                  : "(select at least 2 rooms to compare)"
                : ""}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClearCompare}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50"
            >
              {t.rooms.clearCompare}
            </button>
            <button
              type="button"
              disabled={compareIds.length < 2}
              onClick={onOpenCompare}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-[#1D63DC] hover:bg-[#1751B8] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Columns2 className="w-3.5 h-3.5" />
              {t.rooms.compareNow}
            </button>
          </div>
        </div>
      )}

      {/* Results Grid */}
      {filteredRooms.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-10 text-center space-y-3">
          <h3 className="text-base font-semibold text-[#0F2942]">
            {t.common.noResultsTitle}
          </h3>
          <p className="text-sm text-slate-500">{t.common.noResultsHint}</p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 rounded-xl bg-[#1D63DC] text-white text-xs font-semibold hover:bg-[#1751B8]"
          >
            {t.common.resetFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredRooms.map((room) => {
            const isSaved = savedIds.has(room.id);
            const isCompared = compareIds.includes(room.id);
            const isReported = reportedIds.has(room.id);
            return (
              <article
                key={room.id}
                className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-sm hover:shadow-lg hover:border-[#1565C0]/40 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                  <AppImage
                    src={room.imageUrl}
                    visualKey={room.visualKey}
                    alt={room.title}
                    fallbackType="room"
                    className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-[#1565C0] px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-sm">
                    {room.roomType}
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
                        : room.verificationStatus === "pending_verification"
                        ? t.common.pendingVerification
                        : t.common.unverifiedDemo}
                    </div>
                    <h3 className="text-base font-bold text-[#0F2942] leading-snug line-clamp-2">
                      {room.title}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {room.area}, {room.city} · {room.furnishing}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="inline-flex items-baseline gap-0.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-1">
                      <span className="text-base font-extrabold font-mono tabular-nums text-[#1565C0]">
                        {formatINR(room.monthlyRent)}
                      </span>
                      <span className="text-[11px] font-medium text-[#1565C0]/80">
                        {t.common.perMonth}
                      </span>
                    </span>
                    <span className="text-[11px] font-medium text-slate-500">
                      {t.common.availabilityLabels[room.availability]}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 line-clamp-2">
                    {room.facilities.join(" · ")}
                  </p>

                  <div className="mt-auto pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onInspectRoom(room)}
                      className="px-3.5 py-2 rounded-lg bg-[#0F2942] text-white text-xs font-medium hover:bg-[#1E3F5E] transition-colors whitespace-nowrap"
                    >
                      {t.common.details}
                    </button>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onToggleCompare(room.id)}
                        disabled={!isCompared && compareIds.length >= 3}
                        className={`px-2.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap disabled:opacity-40 ${
                          isCompared
                            ? "bg-[#EBF3FB] border-[#1D63DC] text-[#1D63DC]"
                            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {isCompared ? t.common.compared : t.common.compare}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleSave(room.id)}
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
                        onClick={() => onReportRoom(room)}
                        aria-label={t.common.reportOutdated}
                        title={t.common.reportOutdated}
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
