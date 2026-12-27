import { X } from "lucide-react";
import type { EssentialPlace, Language, RoomListing } from "../types";
import { getTranslations } from "../i18n/translations";
import { formatDistanceKm, formatINR, getNearestByCategory } from "../utils/geo";

interface CompareModalProps {
  open: boolean;
  rooms: RoomListing[];
  essentials: EssentialPlace[];
  reportedIds: Set<string>;
  lang: Language;
  onClose: () => void;
  onRemoveRoom: (id: string) => void;
}

export function CompareModal({
  open,
  rooms,
  essentials,
  reportedIds,
  lang,
  onClose,
  onRemoveRoom,
}: CompareModalProps) {
  const t = getTranslations(lang);
  if (!open || rooms.length === 0) return null;

  const getDistLabel = (room: RoomListing, cats: EssentialPlace["category"][]) => {
    const nearest = getNearestByCategory(room.coordinates, essentials, cats);
    if (!nearest) return "—";
    return `~${formatDistanceKm(nearest.distanceKm)} (${nearest.place.name.split(" (")[0]})`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2942]/45 backdrop-blur-[2px] p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
    >
      <div className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-100">
          <div>
            <h2
              id="compare-modal-title"
              className="text-lg font-bold text-[#0F2942]"
            >
              {lang === "hi" ? "रूम तुलना" : "Side-by-Side Room Comparison"}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.common.demoData} · {t.common.approxStraightLine}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="p-2 rounded-lg text-slate-500 hover:text-[#0F2942] hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-auto p-5 sm:p-6">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 pr-4 w-44 text-xs font-semibold text-slate-500 align-top">
                  {lang === "hi" ? "तुलना मानदंड" : "Attribute"}
                </th>
                {rooms.map((room) => (
                  <th
                    key={room.id}
                    className="text-left py-3 px-3 align-top border-l border-slate-100"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-semibold text-[#0F2942] leading-snug">
                          {room.title}
                        </div>
                        <div className="text-xs font-normal text-slate-500 mt-0.5">
                          {room.area}, {room.city}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveRoom(room.id)}
                        className="text-xs text-slate-400 hover:text-red-600 p-1 shrink-0"
                        title={t.common.remove}
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-600">
                  {lang === "hi" ? "मासिक किराया" : "Monthly Rent"}
                </td>
                {rooms.map((room) => (
                  <td
                    key={room.id}
                    className="py-3 px-3 border-l border-slate-100 font-mono tabular-nums font-bold text-[#0F2942]"
                  >
                    {formatINR(room.monthlyRent)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-600">
                  {lang === "hi" ? "डिपॉजिट" : "Security Deposit"}
                </td>
                {rooms.map((room) => (
                  <td
                    key={room.id}
                    className="py-3 px-3 border-l border-slate-100 font-mono tabular-nums text-slate-700"
                  >
                    {formatINR(room.deposit)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-600">
                  {lang === "hi" ? "प्रकार / फर्निशिंग" : "Type / Furnishing"}
                </td>
                {rooms.map((room) => (
                  <td
                    key={room.id}
                    className="py-3 px-3 border-l border-slate-100 text-slate-700"
                  >
                    {room.roomType} · {room.furnishing}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-600">
                  {lang === "hi" ? "प्राथमिकता" : "Tenant Preference"}
                </td>
                {rooms.map((room) => (
                  <td
                    key={room.id}
                    className="py-3 px-3 border-l border-slate-100 text-slate-700"
                  >
                    {room.genderPreference}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-600">
                  {lang === "hi" ? "उपलब्धता (डेमो)" : "Availability"}
                </td>
                {rooms.map((room) => (
                  <td
                    key={room.id}
                    className="py-3 px-3 border-l border-slate-100 text-slate-700"
                  >
                    {t.common.availabilityLabels[room.availability]}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-600">
                  {lang === "hi" ? "सत्यापन स्थिति" : "Verification"}
                </td>
                {rooms.map((room) => (
                  <td
                    key={room.id}
                    className="py-3 px-3 border-l border-slate-100 text-slate-700"
                  >
                    {reportedIds.has(room.id)
                      ? t.common.communityReported
                      : room.verificationStatus === "pending_verification"
                      ? t.common.pendingVerification
                      : t.common.unverifiedDemo}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-600 align-top">
                  {lang === "hi" ? "सुविधाएँ" : "Facilities"}
                </td>
                {rooms.map((room) => (
                  <td
                    key={room.id}
                    className="py-3 px-3 border-l border-slate-100 text-slate-700 align-top text-xs leading-relaxed"
                  >
                    {room.facilities.join(", ")}
                  </td>
                ))}
              </tr>
              <tr className="bg-[#F8FAFC]">
                <td className="py-3 pr-4 font-medium text-slate-600">
                  {lang === "hi" ? "नज़दीकी अस्पताल" : "Nearest Hospital"}
                </td>
                {rooms.map((room) => (
                  <td
                    key={room.id}
                    className="py-3 px-3 border-l border-slate-100 text-xs text-slate-700 tabular-nums"
                  >
                    {getDistLabel(room, ["hospital", "clinic"])}
                  </td>
                ))}
              </tr>
              <tr className="bg-[#F8FAFC]">
                <td className="py-3 pr-4 font-medium text-slate-600">
                  {lang === "hi" ? "नज़दीकी मार्केट" : "Nearest Market"}
                </td>
                {rooms.map((room) => (
                  <td
                    key={room.id}
                    className="py-3 px-3 border-l border-slate-100 text-xs text-slate-700 tabular-nums"
                  >
                    {getDistLabel(room, ["market"])}
                  </td>
                ))}
              </tr>
              <tr className="bg-[#F8FAFC]">
                <td className="py-3 pr-4 font-medium text-slate-600">
                  {lang === "hi" ? "नज़दीकी स्टेशनरी / MP Online" : "Nearest Stationery / MP Online"}
                </td>
                {rooms.map((room) => (
                  <td
                    key={room.id}
                    className="py-3 px-3 border-l border-slate-100 text-xs text-slate-700 tabular-nums"
                  >
                    {getDistLabel(room, ["stationery", "mp_online"])}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-medium text-slate-600">
                  {t.common.lastUpdated}
                </td>
                {rooms.map((room) => (
                  <td
                    key={room.id}
                    className="py-3 px-3 border-l border-slate-100 font-mono tabular-nums text-xs text-slate-500"
                  >
                    {room.lastUpdated}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
