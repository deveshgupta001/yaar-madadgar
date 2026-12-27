import { Info, MapPin, ShieldAlert } from "lucide-react";
import type { AreaSafetyProfile, EssentialPlace, Language } from "../types";
import { getTranslations } from "../i18n/translations";
import { formatDistanceKm, haversineKm } from "../utils/geo";

interface SafetyPanelProps {
  profile: AreaSafetyProfile | null;
  referenceCoords: { lat: number; lng: number };
  essentials: EssentialPlace[];
  areaLabel: string;
  lang: Language;
  reportedCount?: number;
}

export function SafetyPanel({
  profile,
  referenceCoords,
  essentials,
  areaLabel,
  lang,
  reportedCount = 0,
}: SafetyPanelProps) {
  const t = getTranslations(lang);

  const nearbyHospitals = essentials
    .filter((p) => p.category === "hospital" || p.category === "clinic")
    .map((place) => ({
      place,
      distanceKm: haversineKm(referenceCoords, place.coordinates),
    }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, 2);

  return (
    <div className="rounded-xl border border-[#DCEAF8] bg-[#F4F8FC] p-4 sm:p-5 space-y-3">
      <div className="flex items-start gap-2.5">
        <ShieldAlert className="w-4 h-4 text-[#1D63DC] mt-0.5 shrink-0" />
        <div>
          <h4 className="text-sm font-semibold text-[#0F2942]">
            {t.explore.safetyTitle} — {areaLabel}
          </h4>
          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
            {t.explore.safetySubtitle}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
        <div className="bg-white rounded-lg border border-slate-200/80 p-3">
          <div className="font-semibold text-[#0F2942] mb-1">
            {lang === "hi" ? "स्ट्रीट लाइटिंग स्थिति" : "Street Lighting Data"}
          </div>
          <p className="text-slate-600 leading-relaxed">
            {profile?.streetLightingStatus ??
              (lang === "hi"
                ? "उपलब्ध नहीं — स्वयं क्षेत्र का निरीक्षण करें।"
                : "Not available in demo dataset — field check recommended.")}
          </p>
        </div>

        <div className="bg-white rounded-lg border border-slate-200/80 p-3">
          <div className="font-semibold text-[#0F2942] mb-1">
            {lang === "hi" ? "सार्वजनिक परिवहन" : "Public Transport Access"}
          </div>
          <p className="text-slate-600 leading-relaxed">
            {profile?.publicTransportNotes ??
              (lang === "hi"
                ? "स्थानीय बस व ऑटो उपलब्धता सीधे जाँचें।"
                : "Confirm bus and auto stands locally.")}
          </p>
        </div>

        <div className="bg-white rounded-lg border border-slate-200/80 p-3">
          <div className="font-semibold text-[#0F2942] mb-1">
            {lang === "hi" ? "नज़दीकी अस्पताल / क्लिनिक" : "Nearby Hospitals / Clinics"}
          </div>
          {nearbyHospitals.length > 0 ? (
            <ul className="space-y-1 text-slate-600">
              {nearbyHospitals.map(({ place, distanceKm }) => (
                <li key={place.id} className="flex items-center justify-between gap-2">
                  <span className="truncate flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                    {place.name}
                  </span>
                  <span className="font-mono tabular-nums text-[#0F2942] shrink-0">
                    ~{formatDistanceKm(distanceKm)}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-slate-500">
              {lang === "hi" ? "कोई सैंपल अस्पताल निर्देशांक नहीं।" : "No sample hospital marker nearby."}
            </p>
          )}
        </div>

        <div className="bg-white rounded-lg border border-slate-200/80 p-3">
          <div className="font-semibold text-[#0F2942] mb-1">
            {lang === "hi" ? "सत्यापित रिपोर्ट संख्या" : "Verified & Local Reports"}
          </div>
          <p className="text-slate-600 tabular-nums">
            {lang === "hi"
              ? `सत्यापित सुरक्षा रिपोर्ट: ${profile?.verifiedReportsCount ?? 0} · उपयोगकर्ता लिस्टिंग फ्लैग: ${reportedCount}`
              : `Verified area reports: ${profile?.verifiedReportsCount ?? 0} · Listing flags submitted: ${reportedCount}`}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            {lang === "hi" ? "समीक्षा तिथि: " : "Last reviewed: "}
            <span className="font-mono tabular-nums">
              {profile?.lastReviewed ?? "N/A"}
            </span>
          </p>
        </div>
      </div>

      <div className="flex items-start gap-2 text-[11px] text-slate-600 pt-1">
        <Info className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
        <span>
          {profile?.dataLimitationNote ??
            (lang === "hi"
              ? "डेमो डेटा में कोई लाइव सुरक्षा स्कोर उपलब्ध नहीं है। हम बिना विश्वसनीय प्रमाण के किसी क्षेत्र को सुरक्षित घोषित नहीं करते।"
              : "No numerical safety score is generated from incomplete data. Never assume safety without independent local verification.")}{" "}
          ({t.common.approxStraightLine}.)
        </span>
      </div>
    </div>
  );
}
