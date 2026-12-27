import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import { Bookmark, Compass, LocateFixed, MapPin, Search } from "lucide-react";
import type {
  AreaSafetyProfile,
  Coordinates,
  EssentialPlace,
  Language,
  PlaceCategory,
  TouristAttraction,
} from "../types";
import { getTranslations } from "../i18n/translations";
import { formatDistanceKm, haversineKm } from "../utils/geo";
import { AppImage } from "../components/AppImage";
import { SafetyPanel } from "../components/SafetyPanel";

interface ExplorePageProps {
  lang: Language;
  essentials: EssentialPlace[];
  touristPlaces: TouristAttraction[];
  safetyProfiles: AreaSafetyProfile[];
  savedTouristIds: Set<string>;
  onToggleSaveTourist: (id: string) => void;
}

const CATEGORY_LABELS: Record<PlaceCategory, string> = {
  hospital: "Hospital",
  clinic: "Clinic",
  medical_store: "Medical Store",
  stationery: "Stationery",
  mp_online: "MP Online",
  bank: "Bank / ATM",
  market: "Market",
  hotel: "Hotel",
  restaurant: "Restaurant",
  transport: "Transit Hub",
};

const CATEGORY_COLORS: Record<PlaceCategory, string> = {
  hospital: "#DC2626",
  clinic: "#E11D48",
  medical_store: "#059669",
  stationery: "#1D63DC",
  mp_online: "#7C3AED",
  bank: "#0F2942",
  market: "#D97706",
  hotel: "#0284C7",
  restaurant: "#EA580C",
  transport: "#0891B2",
};

export function ExplorePage({
  lang,
  essentials,
  touristPlaces,
  safetyProfiles,
  savedTouristIds,
  onToggleSaveTourist,
}: ExplorePageProps) {
  const t = getTranslations(lang);
  const [activeTab, setActiveTab] = useState<"essentials" | "tourist">("essentials");
  const [placeQuery, setPlaceQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<PlaceCategory | "all">("all");
  const [cityFilter, setCityFilter] = useState("All");
  const [touristQuery, setTouristQuery] = useState("");

  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState("");
  const [selectedCoords, setSelectedCoords] = useState<Coordinates>({
    lat: 23.2328,
    lng: 77.4342,
  });
  const [selectedAreaLabel, setSelectedAreaLabel] = useState("MP Nagar, Bhopal");

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const cities = useMemo(
    () => Array.from(new Set(essentials.map((e) => e.city))).sort(),
    [essentials]
  );

  const filteredEssentials = useMemo(() => {
    const q = placeQuery.trim().toLowerCase();
    const refOrigin = userLocation ?? { lat: 23.2328, lng: 77.4342 };
    return essentials
      .filter((p) => {
        if (cityFilter !== "All" && p.city !== cityFilter) return false;
        if (categoryFilter !== "all" && p.category !== categoryFilter) return false;
        if (
          q &&
          !`${p.name} ${p.area} ${p.city} ${p.state ?? ""} ${p.category} ${p.notes}`
            .toLowerCase()
            .includes(q)
        ) {
          return false;
        }
        return true;
      })
      .map((place) => ({
        place,
        distanceKm: haversineKm(refOrigin, place.coordinates),
      }))
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [essentials, placeQuery, categoryFilter, cityFilter, userLocation]);

  const filteredTourist = useMemo(() => {
    const q = touristQuery.trim().toLowerCase();
    return touristPlaces.filter((tp) => {
      if (!q) return true;
      return `${tp.name} ${tp.city} ${tp.state} ${tp.category} ${tp.description}`
        .toLowerCase()
        .includes(q);
    });
  }, [touristPlaces, touristQuery]);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [23.2328, 77.4342],
      zoom: 12,
      scrollWheelZoom: false,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersLayerRef.current = null;
    };
  }, []);

  // Update markers whenever active tab or filters change
  useEffect(() => {
    const map = mapRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    const boundsPoints: L.LatLngExpression[] = [];

    if (userLocation) {
      const userMarker = L.circleMarker([userLocation.lat, userLocation.lng], {
        radius: 9,
        fillColor: "#1D63DC",
        color: "#FFFFFF",
        weight: 3,
        opacity: 1,
        fillOpacity: 1,
      }).bindPopup("<strong>Your Current Location</strong><br/>Used only for straight-line distance estimates.");
      userMarker.addTo(layer);
      boundsPoints.push([userLocation.lat, userLocation.lng]);
    }

    if (activeTab === "essentials") {
      for (const { place, distanceKm } of filteredEssentials) {
        const color = CATEGORY_COLORS[place.category];
        const marker = L.circleMarker(
          [place.coordinates.lat, place.coordinates.lng],
          {
            radius: 7,
            fillColor: color,
            color: "#FFFFFF",
            weight: 2,
            opacity: 1,
            fillOpacity: 0.92,
          }
        ).bindPopup(
          `<div style="min-width:170px">
            <div style="font-size:11px;color:#64748b">${CATEGORY_LABELS[place.category]} · Demo marker</div>
            <div style="font-weight:700;color:#0F2942;margin:2px 0">${place.name}</div>
            <div style="font-size:11px;color:#475569">${place.address}</div>
            <div style="font-size:11px;color:#1D63DC;margin-top:4px">~${formatDistanceKm(distanceKm)} straight-line</div>
          </div>`
        );
        marker.on("click", () => {
          setSelectedCoords(place.coordinates);
          setSelectedAreaLabel(`${place.area}, ${place.city}`);
        });
        marker.addTo(layer);
        boundsPoints.push([place.coordinates.lat, place.coordinates.lng]);
      }
    } else {
      for (const tp of filteredTourist) {
        const marker = L.circleMarker([tp.coordinates.lat, tp.coordinates.lng], {
          radius: 8,
          fillColor: "#E11D48",
          color: "#FFFFFF",
          weight: 2.5,
          opacity: 1,
          fillOpacity: 0.92,
        }).bindPopup(
          `<div style="min-width:180px">
            <div style="font-size:11px;color:#64748b">${tp.category} · Sample</div>
            <div style="font-weight:700;color:#0F2942;margin:2px 0">${tp.name}</div>
            <div style="font-size:11px;color:#475569">${tp.city}, ${tp.state}</div>
          </div>`
        );
        marker.addTo(layer);
        boundsPoints.push([tp.coordinates.lat, tp.coordinates.lng]);
      }
    }

    if (boundsPoints.length === 1) {
      map.setView(boundsPoints[0], 14);
    } else if (boundsPoints.length > 1) {
      map.fitBounds(L.latLngBounds(boundsPoints), { padding: [32, 32], maxZoom: 14 });
    }
  }, [activeTab, filteredEssentials, filteredTourist, userLocation]);

  const handleRequestLocation = () => {
    setLocationError("");
    if (!navigator.geolocation) {
      setLocationError(
        lang === "hi"
          ? "इस ब्राउज़र में लोकेशन सुविधा उपलब्ध नहीं है।"
          : "Geolocation is not supported in this browser."
      );
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setUserLocation(coords);
        setSelectedCoords(coords);
        setSelectedAreaLabel(lang === "hi" ? "आपकी वर्तमान लोकेशन" : "Your Current Location");
        setLocating(false);
        mapRef.current?.setView([coords.lat, coords.lng], 13);
      },
      (err) => {
        setLocating(false);
        setLocationError(
          err.code === err.PERMISSION_DENIED
            ? lang === "hi"
              ? "लोकेशन अनुमति अस्वीकृत। हम MP Nagar, Bhopal को केंद्र मानकर अनुमानित दूरी दिखा रहे हैं।"
              : "Location permission denied. Using MP Nagar, Bhopal as reference for straight-line estimates."
            : lang === "hi"
            ? "आपकी लोकेशन प्राप्त नहीं हो सकी। कृपया बाद में पुनः प्रयास करें।"
            : "Could not determine your current location. Using default city reference."
        );
      },
      { timeout: 8000 }
    );
  };

  const focusOnMap = (coords: Coordinates, areaLabel: string, zoom = 14) => {
    setSelectedCoords(coords);
    setSelectedAreaLabel(areaLabel);
    mapRef.current?.setView([coords.lat, coords.lng], zoom, { animate: true });
    mapContainerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const safetyProfile =
    safetyProfiles.find((sp) =>
      selectedAreaLabel.toLowerCase().includes(sp.area.toLowerCase())
    ) ?? null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
            {t.explore.title}
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">{t.explore.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleRequestLocation}
          disabled={locating}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4F8FC] border border-[#CFE4FC] text-[#1D63DC] text-xs font-semibold hover:bg-[#E8F1FA] transition-colors disabled:opacity-60 whitespace-nowrap"
        >
          <LocateFixed className="w-4 h-4 shrink-0" />
          {locating ? t.explore.locating : t.explore.useMyLocation}
        </button>
      </div>

      {locationError && (
        <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
          {locationError}
        </div>
      )}

      {/* Segmented Tabs */}
      <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
        <button
          type="button"
          onClick={() => setActiveTab("essentials")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
            activeTab === "essentials"
              ? "bg-white text-[#0F2942] shadow-sm"
              : "text-slate-600 hover:text-[#0F2942]"
          }`}
        >
          <MapPin className="w-4 h-4" />
          {t.explore.tabEssentials}
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("tourist")}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
            activeTab === "tourist"
              ? "bg-white text-[#0F2942] shadow-sm"
              : "text-slate-600 hover:text-[#0F2942]"
          }`}
        >
          <Compass className="w-4 h-4" />
          {t.explore.tabTourist}
        </button>
      </div>

      {/* Interactive Leaflet Map */}
      <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
        <div
          ref={mapContainerRef}
          className="w-full h-[340px] sm:h-[400px] bg-[#EBF3FB]"
          aria-label="Interactive OpenStreetMap Explorer"
        />
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#F8FAFC] border-t border-slate-100 text-[11px] text-slate-500">
          <span>{t.explore.attributionNote}</span>
          <span>{t.explore.locationConsentNote}</span>
        </div>
      </div>

      {activeTab === "essentials" ? (
        <div className="space-y-5">
          {/* Essential Filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={placeQuery}
                onChange={(e) => setPlaceQuery(e.target.value)}
                placeholder={t.explore.searchPlacePlaceholder}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0F2942]"
              />
            </div>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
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
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as PlaceCategory | "all")}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-[#0F2942]"
            >
              <option value="all">All Categories</option>
              {(Object.keys(CATEGORY_LABELS) as PlaceCategory[]).map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_LABELS[cat]}
                </option>
              ))}
            </select>
          </div>

          {filteredEssentials.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">
              {t.common.noResultsTitle}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredEssentials.map(({ place, distanceKm }) => (
                <button
                  key={place.id}
                  type="button"
                  onClick={() =>
                    focusOnMap(place.coordinates, `${place.area}, ${place.city}`, 15)
                  }
                  className="text-left rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm hover:shadow-md hover:border-[#1565C0]/40 hover:-translate-y-0.5 transition-all duration-200 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span
                      className="font-bold px-2 py-0.5 rounded-full bg-slate-100"
                      style={{ color: CATEGORY_COLORS[place.category] }}
                    >
                      {CATEGORY_LABELS[place.category]}
                    </span>
                    <span className="font-mono tabular-nums font-semibold text-[#1565C0] bg-[#EFF6FF] px-2 py-0.5 rounded-full">
                      ~{formatDistanceKm(distanceKm)}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-[#0F2942]">{place.name}</div>
                  <div className="text-xs text-slate-500">
                    {place.area}, {place.city}
                  </div>
                  <div className="text-xs text-slate-600">{place.timings}</div>
                  <div className="text-[11px] text-slate-500">{place.notes}</div>
                </button>
              ))}
            </div>
          )}

          <SafetyPanel
            profile={safetyProfile}
            referenceCoords={selectedCoords}
            essentials={essentials}
            areaLabel={selectedAreaLabel}
            lang={lang}
          />
        </div>
      ) : (
        <div className="space-y-5">
          <div className="relative max-w-xl">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={touristQuery}
              onChange={(e) => setTouristQuery(e.target.value)}
              placeholder={t.explore.searchTouristPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-[#0F2942]"
            />
          </div>

          {filteredTourist.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-500">
              {t.common.noResultsTitle}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredTourist.map((tp) => {
                const isSaved = savedTouristIds.has(tp.id);
                return (
                  <article
                    key={tp.id}
                    className="group flex flex-col rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-sm hover:shadow-lg hover:border-[#1565C0]/40 hover:-translate-y-1 transition-all duration-200"
                  >
                    <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                      <AppImage
                        src={tp.imageUrl}
                        visualKey={tp.visualKey}
                        alt={tp.name}
                        fallbackType="place"
                        className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-[#1565C0] px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-sm">
                        {tp.category}
                      </span>
                      <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm border border-amber-200/80 text-amber-800 px-2 py-0.5 rounded-full text-[10px] font-semibold">
                        {t.common.demoData}
                      </span>
                    </div>
                    <div className="flex-1 flex flex-col p-4 sm:p-5 space-y-2.5">
                      <h3 className="text-base font-bold text-[#0F2942]">{tp.name}</h3>
                      <p className="text-xs font-semibold text-[#00897B]">
                        {tp.city}, {tp.state}
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed flex-1">
                        {tp.description}
                      </p>
                      <div className="text-[11px] text-slate-500 space-y-0.5 pt-2 border-t border-slate-100">
                        <div>Best time: {tp.bestTime}</div>
                        <div>Entry: {tp.estimatedEntryFee}</div>
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() =>
                            focusOnMap(tp.coordinates, `${tp.city}, ${tp.state}`, 12)
                          }
                          className="px-3.5 py-2 rounded-lg bg-[#0F2942] text-white text-xs font-medium hover:bg-[#1E3F5E]"
                        >
                          {lang === "hi" ? "नक्शे पर देखें" : "Show on Map"}
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleSaveTourist(tp.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                            isSaved
                              ? "bg-[#1D63DC] border-[#1D63DC] text-white"
                              : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                          {isSaved ? t.common.saved : t.common.save}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
