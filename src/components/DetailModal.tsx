import { Bookmark, Clock, Flag, MapPin, Phone, X } from "lucide-react";
import type {
  AreaSafetyProfile,
  EssentialPlace,
  HostelListing,
  Language,
  RoomListing,
  TiffinListing,
} from "../types";
import { getTranslations } from "../i18n/translations";
import { formatDistanceKm, formatINR, getNearbyPlaces } from "../utils/geo";
import { AppImage } from "./AppImage";
import { SafetyPanel } from "./SafetyPanel";

type DetailPayload =
  | { type: "room"; data: RoomListing }
  | { type: "hostel"; data: HostelListing }
  | { type: "tiffin"; data: TiffinListing };

interface DetailModalProps {
  item: DetailPayload | null;
  lang: Language;
  isSaved: boolean;
  isReported: boolean;
  reportedCountForArea: number;
  essentials: EssentialPlace[];
  safetyProfiles: AreaSafetyProfile[];
  onClose: () => void;
  onToggleSave: () => void;
  onOpenReport: () => void;
}

export function DetailModal({
  item,
  lang,
  isSaved,
  isReported,
  reportedCountForArea,
  essentials,
  safetyProfiles,
  onClose,
  onToggleSave,
  onOpenReport,
}: DetailModalProps) {
  const t = getTranslations(lang);
  if (!item) return null;

  const { type, data } = item;
  const title = type === "room" ? data.title : data.name;
  const nearby = getNearbyPlaces(data.coordinates, essentials, 6);
  const safetyProfile =
    safetyProfiles.find(
      (s) =>
        s.city.toLowerCase() === data.city.toLowerCase() &&
        s.area.toLowerCase() === data.area.toLowerCase()
    ) ?? null;

  const verificationLabel = isReported
    ? t.common.communityReported
    : data.verificationStatus === "pending_verification"
    ? t.common.pendingVerification
    : t.common.unverifiedDemo;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2942]/45 backdrop-blur-[2px] p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
        <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-slate-100 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 mb-1">
              <span className="font-medium text-amber-700">{t.common.demoData}</span>
              <span aria-hidden="true">·</span>
              <span>{verificationLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{t.common.availabilityLabels[data.availability]}</span>
            </div>
            <h2
              id="detail-modal-title"
              className="text-lg sm:text-xl font-bold text-[#0F2942] leading-snug"
            >
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="p-2 rounded-lg text-slate-500 hover:text-[#0F2942] hover:bg-slate-100 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-5 items-stretch">
            <div className="md:col-span-2 rounded-xl overflow-hidden bg-slate-100 h-48 md:h-auto">
              <AppImage
                src={data.imageUrl}
                visualKey={data.visualKey}
                alt={title}
                fallbackType={type}
                className="w-full h-full"
              />
            </div>

            <div className="md:col-span-3 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold font-mono tabular-nums text-[#0F2942]">
                    {type === "room"
                      ? formatINR(data.monthlyRent)
                      : type === "hostel"
                      ? formatINR(data.monthlyFee)
                      : formatINR(data.monthlyPrice)}
                  </span>
                  <span className="text-sm text-slate-500">{t.common.perMonth}</span>
                </div>

                <div className="mt-1 text-xs text-slate-600 tabular-nums space-x-2">
                  {type === "room" && (
                    <>
                      <span>Deposit: {formatINR(data.deposit)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{data.roomType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{data.furnishing}</span>
                    </>
                  )}
                  {type === "hostel" && (
                    <>
                      <span>Admission: {formatINR(data.admissionFee)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{data.sharingType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{data.gender}</span>
                      <span aria-hidden="true">·</span>
                      <span>{data.mealsIncluded ? "Meals included" : "Meals separate"}</span>
                    </>
                  )}
                  {type === "tiffin" && (
                    <>
                      <span>Single meal: {formatINR(data.singleMealPrice)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{data.mealType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{data.deliveryAvailable ? "Delivery available" : "Dine-in / Pickup"}</span>
                    </>
                  )}
                </div>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {data.description}
                </p>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 pt-3 border-t border-slate-100">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#1D63DC] mt-0.5 shrink-0" />
                  <span>{data.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#1D63DC] shrink-0" />
                  <span className="font-mono tabular-nums">{data.contactPhone}</span>
                  {type === "room" && <span className="text-slate-400">· {data.contactName}</span>}
                  {type === "hostel" && <span className="text-slate-400">· {data.wardenName}</span>}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>
                    {type === "tiffin" ? `${data.timings} · ` : ""}
                    {t.common.lastUpdated}:{" "}
                    <span className="font-mono tabular-nums">{data.lastUpdated}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {(type === "room" || type === "hostel") && (
            <div>
              <h3 className="text-sm font-semibold text-[#0F2942] mb-2">
                {lang === "hi" ? "उपलब्ध सुविधाएँ (सैंपल)" : "Listed Facilities (Sample)"}
              </h3>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-700 bg-[#F8FAFC] border border-slate-200/80 rounded-xl px-4 py-3">
                {data.facilities.map((fac) => (
                  <span key={fac} className="font-medium">
                    • {fac}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
              <h3 className="text-sm font-semibold text-[#0F2942]">
                {lang === "hi" ? "आस-पास की ज़रूरी जगहें" : "Nearby Essential Places"}
              </h3>
              <span className="text-[11px] text-slate-500">
                {t.common.approxStraightLine}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {nearby.map(({ place, distanceKm }) => (
                <div
                  key={place.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 px-3.5 py-2.5 text-xs"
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
            profile={safetyProfile}
            referenceCoords={data.coordinates}
            essentials={essentials}
            areaLabel={`${data.area}, ${data.city}`}
            lang={lang}
            reportedCount={reportedCountForArea}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-3.5 border-t border-slate-100 bg-slate-50/70 shrink-0">
          <button
            type="button"
            onClick={onOpenReport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-xl hover:bg-amber-100 transition-colors"
          >
            <Flag className="w-3.5 h-3.5" />
            {t.common.reportOutdated}
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleSave}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-xl transition-colors ${
                isSaved
                  ? "bg-[#0F2942] text-white"
                  : "bg-[#1D63DC] text-white hover:bg-[#1751B8]"
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {isSaved ? t.common.saved : t.common.save}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-100 transition-colors"
            >
              {t.common.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
