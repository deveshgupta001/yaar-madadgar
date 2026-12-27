import { useState } from "react";
import { Flag, X } from "lucide-react";
import type { Language } from "../types";
import { getTranslations } from "../i18n/translations";

interface ReportModalProps {
  open: boolean;
  itemName: string;
  itemType: "room" | "hostel" | "tiffin";
  lang: Language;
  onClose: () => void;
  onSubmit: (reason: string, details: string) => void;
}

const REASONS = [
  "Price / fee seems outdated",
  "Listing appears unavailable or filled",
  "Incorrect contact number or address",
  "Facilities listed do not match",
  "Duplicate or misleading sample listing",
];

export function ReportModal({
  open,
  itemName,
  itemType,
  lang,
  onClose,
  onSubmit,
}: ReportModalProps) {
  const t = getTranslations(lang);
  const [reason, setReason] = useState(REASONS[0]);
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason) {
      setError(lang === "hi" ? "कृपया एक कारण चुनें।" : "Please select a reason.");
      return;
    }
    if (details.trim().length > 0 && details.trim().length < 5) {
      setError(
        lang === "hi"
          ? "कृपया कम से कम 5 अक्षरों का विवरण लिखें।"
          : "Please enter at least 5 characters in additional details."
      );
      return;
    }
    setError("");
    onSubmit(reason, details.trim());
    setDetails("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2942]/45 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <Flag className="w-4 h-4 text-amber-600 shrink-0" />
            <h2
              id="report-modal-title"
              className="text-base font-semibold text-[#0F2942]"
            >
              {t.common.reportOutdated}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.close}
            className="p-2 rounded-lg text-slate-500 hover:text-[#0F2942] hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="text-sm text-slate-600">
            <span className="font-medium text-[#0F2942]">{itemName}</span>
            <span className="mx-1.5 text-slate-300">·</span>
            <span className="capitalize">{itemType}</span>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed bg-[#F4F8FC] border border-[#DCEAF8] rounded-xl p-3">
            {lang === "hi"
              ? "डेमो मोड में यह रिपोर्ट आपके ब्राउज़र में सहेजी जाती है और इस लिस्टिंग को 'उपयोगकर्ता रिपोर्टेड' चिह्नित करती है।"
              : "In demo mode, this report is saved locally in your browser and flags the listing as reported so judges can test the workflow."}
          </p>

          <div>
            <label className="block text-sm font-medium text-[#0F2942] mb-1.5">
              {lang === "hi" ? "समस्या का कारण" : "Reason for report"}
            </label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/30 focus:border-[#1D63DC]"
            >
              {REASONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#0F2942] mb-1.5">
              {lang === "hi" ? "अतिरिक्त विवरण (वैकल्पिक)" : "Additional details (optional)"}
            </label>
            <textarea
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              rows={3}
              placeholder={
                lang === "hi"
                  ? "उदाहरण: किराया अब अलग बताया गया या संपर्क उपलब्ध नहीं..."
                  : "e.g., Observed rent change or contact unreachable..."
              }
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F2942] bg-white focus:outline-none focus:ring-2 focus:ring-[#1D63DC]/30 focus:border-[#1D63DC] resize-none"
            />
          </div>

          {error && <p className="text-xs font-medium text-red-600">{error}</p>}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"
            >
              {t.common.cancel}
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-[#1D63DC] rounded-xl hover:bg-[#1751B8] transition-colors"
            >
              {t.common.submitReport}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
