import { CheckCircle2, FileWarning, KeyRound } from "lucide-react";
import type { Language, OutdatedReport } from "../types";
import { getTranslations } from "../i18n/translations";

interface AboutPageProps {
  lang: Language;
  reports: OutdatedReport[];
  firebaseConfigured: boolean;
}

const WORKING_WITHOUT_KEYS = [
  "1. Room Rent Search (city, area, rent cap, type, furnishing, facilities, sorting)",
  "2. Hostel Finder (fees, sharing, category, meals filter, contacts)",
  "3. Tiffin Centre Finder (monthly price, meal type, delivery, timings)",
  "4. Area-wise All-in-One Search (rooms, hostels, tiffin & straight-line nearby essentials)",
  "5. Smart Budget Matcher (strictly never recommends above entered budget)",
  "6. Location Explorer (Leaflet + OpenStreetMap tiles, search, consent geolocation)",
  "7. Tourist Place Discovery (sample attractions by city/state with map pins)",
  "8. Price and Details modals with facilities, contacts & straight-line distances",
  "9. Demo verification status, last-updated dates & Report Outdated workflow",
  "10. Side-by-Side Room Comparison (up to 3 rooms)",
  "11. Transparent Safety Information panel (no fabricated numeric safety scores)",
  "12. Hindi + English language toggle across UI",
  "13. Save & Favourites persisted in browser localStorage",
];

const REQUIRES_CONFIG = [
  "14. AI Trip Planner — requires server-side GEMINI_API_KEY (POST /api/trip-planner using @google/genai).",
  "Optional Firebase Cloud Sync & Google Sign-In — requires VITE_FIREBASE_* environment variables; otherwise runs in Demo Mode.",
];

const TEST_CHECKLIST = [
  "Open Find Rooms, search 'MP Nagar', adjust rent slider, filter by Wi-Fi, sort Low to High.",
  "Open Hostels, enable 'Meals Included Only', filter by Boys/Girls.",
  "Open Tiffin, toggle 'Home Delivery Only', inspect timings and single-meal price.",
  "On Home, enter 'Indrapuri' in Area-wise All-in-One Search and inspect grouped results.",
  "Open Budget Planner, enter ₹7,500 — verify no Room + Tiffin or Hostel total exceeds ₹7,500.",
  "Open Explore, click categories, click 'Use Current Location' (or deny permission to verify graceful fallback).",
  "Switch Explore to 'Tourist Places', search 'Sanchi', click 'Show on Map'.",
  "Click 'View Details' on any listing to verify deposit/fees, contact, and approximate distances.",
  "Click 'Report Outdated', submit a reason, verify listing updates to 'Flagged by user'.",
  "In Find Rooms, select 2–3 rooms with 'Compare' and open 'Compare Side by Side'.",
  "Verify Safety Information panel shows hospital distance, lighting limitation, and zero fake score.",
  "Click 'हिंदी में बदलें' in the sidebar and verify navigation, titles, and buttons switch language.",
  "Save a room, hostel, tiffin, and tourist place; refresh browser; verify they remain in Saved.",
  "Open Trip Planner, use 'Bhopal · ₹3,000 · 2 days', click Generate Itinerary (requires GEMINI_API_KEY).",
];

const LIMITATIONS = [
  "All rooms, hostels, tiffins, shops, and tourist descriptions are clearly labeled DEMO DATA, not live-verified listings.",
  "Distances are approximate straight-line (Haversine) distances, not turn-by-turn road routing.",
  "No live street-lighting audits, official crime feeds, or owner KYC verification APIs are connected.",
  "Outdated listing reports are persisted locally in Demo Mode unless wired to a backend database.",
  "Gemini trip cost estimates fluctuate seasonally and must be confirmed locally.",
];

export function AboutPage({ lang, reports, firebaseConfigured }: AboutPageProps) {
  const t = getTranslations(lang);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
          {t.about.title}
        </h1>
        <p className="text-sm text-slate-600">{t.about.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Working Without External API Keys (Features 1–13)</span>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed">
            {WORKING_WITHOUT_KEYS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-[#1D63DC] font-semibold text-sm">
              <KeyRound className="w-4 h-4 shrink-0" />
              <span>Requires API Keys or Optional Configuration</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed list-disc list-inside">
              {REQUIRES_CONFIG.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="text-[11px] bg-[#F4F8FC] border border-[#DCEAF8] rounded-xl p-3 text-slate-700">
              Firebase client config status:{" "}
              <strong>{firebaseConfigured ? "Detected" : "Demo Mode (localStorage active)"}</strong>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <div className="flex items-center gap-2 text-amber-700 font-semibold text-sm">
              <FileWarning className="w-4 h-4 shrink-0" />
              <span>Known Limitations &amp; Data Honesty</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-600 leading-relaxed list-disc list-inside">
              {LIMITATIONS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Run & Deploy Guide */}
      <section className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6 space-y-3">
        <h2 className="text-lg font-bold text-[#0F2942]">
          Run Locally, Export to GitHub &amp; Deploy
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700">
          <div className="space-y-1.5">
            <div className="font-semibold text-[#0F2942]">Run Locally</div>
            <pre className="rounded-xl bg-[#0F2942] text-slate-100 p-3 font-mono text-[11px] overflow-x-auto">
{`npm install
cp .env.example .env
# Add GEMINI_API_KEY in .env for AI Trip Planner
npm run dev   # Opens http://localhost:3000`}
            </pre>
          </div>
          <div className="space-y-1.5">
            <div className="font-semibold text-[#0F2942]">Export, GitHub &amp; Deploy</div>
            <ol className="list-decimal list-inside space-y-1 leading-relaxed text-slate-600">
              <li>Export or push the project to GitHub using the workspace GitHub/export panel.</li>
              <li>Deploy to any Node.js host (Cloud Run, Render, Railway) supporting Express.</li>
              <li>Set <code className="font-mono bg-slate-200/70 px-1 rounded">GEMINI_API_KEY</code> as a server secret and optionally add <code className="font-mono bg-slate-200/70 px-1 rounded">VITE_FIREBASE_*</code> variables.</li>
              <li>Build command: <code className="font-mono bg-slate-200/70 px-1 rounded">npm run build</code> · Dev: <code className="font-mono bg-slate-200/70 px-1 rounded">npm run dev</code></li>
            </ol>
          </div>
        </div>
      </section>

      {/* Manual Testing Checklist */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3">
        <h2 className="text-lg font-bold text-[#0F2942]">
          Manual Testing Checklist (14 Features)
        </h2>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 text-xs text-slate-600 list-decimal list-inside">
          {TEST_CHECKLIST.map((item, idx) => (
            <li key={idx} className="leading-relaxed">
              {item}
            </li>
          ))}
        </ol>
      </section>

      {/* Local Outdated Reports Log */}
      {reports.length > 0 && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-5 space-y-3">
          <h2 className="text-sm font-bold text-[#0F2942]">
            Submitted Outdated-Listing Reports (Local Session · {reports.length})
          </h2>
          <div className="space-y-2">
            {reports.map((rep) => (
              <div
                key={rep.id}
                className="rounded-xl bg-white border border-amber-200/80 px-3.5 py-2.5 text-xs flex flex-wrap justify-between gap-2"
              >
                <div>
                  <span className="font-semibold text-[#0F2942]">{rep.itemName}</span>{" "}
                  <span className="text-slate-500">({rep.itemType})</span> — {rep.reason}
                  {rep.details ? <span className="text-slate-600"> · “{rep.details}”</span> : null}
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  {new Date(rep.submittedAt).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
