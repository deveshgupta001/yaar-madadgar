import { useEffect, useMemo, useState } from "react";
import { Menu, X } from "lucide-react";
import type {
  HostelListing,
  Language,
  NavRoute,
  OutdatedReport,
  RoomListing,
  SavedItemsState,
  TiffinListing,
} from "./types";
import {
  AREA_SAFETY_PROFILES,
  SAMPLE_ESSENTIALS,
  SAMPLE_HOSTELS,
  SAMPLE_ROOMS,
  SAMPLE_TIFFINS,
  SAMPLE_TOURIST_PLACES,
} from "./data/demoData";
import { getTranslations } from "./i18n/translations";
import {
  isFirebaseConfigured,
  loadSavedFromFirestore,
  persistSavedToFirestore,
  signInWithGoogleOptional,
  signOutOptional,
} from "./services/firebase";
import { Sidebar } from "./components/Sidebar";
import { BrandLogo } from "./components/BrandLogo";
import { DetailModal } from "./components/DetailModal";
import { ReportModal } from "./components/ReportModal";
import { CompareModal } from "./components/CompareModal";
import { HomePage } from "./pages/HomePage";
import { RoomsPage } from "./pages/RoomsPage";
import { HostelsPage } from "./pages/HostelsPage";
import { TiffinPage } from "./pages/TiffinPage";
import { ExplorePage } from "./pages/ExplorePage";
import { BudgetPage } from "./pages/BudgetPage";
import { TripPlannerPage } from "./pages/TripPlannerPage";
import { SavedPage } from "./pages/SavedPage";
import { AboutPage } from "./pages/AboutPage";

const STORAGE_SAVED_KEY = "yaar_madadgar_saved_v1";
const STORAGE_REPORTS_KEY = "yaar_madadgar_reports_v1";
const STORAGE_LANG_KEY = "yaar_madadgar_lang_v1";

const EMPTY_SAVED: SavedItemsState = {
  rooms: [],
  hostels: [],
  tiffin: [],
  tourist: [],
};

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function App() {
  const [route, setRoute] = useState<NavRoute>("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoBannerDismissed, setDemoBannerDismissed] = useState(false);

  const [lang, setLang] = useState<Language>(() => {
    try {
      return localStorage.getItem(STORAGE_LANG_KEY) === "hi" ? "hi" : "en";
    } catch {
      return "en";
    }
  });

  const [saved, setSaved] = useState<SavedItemsState>(() =>
    readJsonStorage<SavedItemsState>(STORAGE_SAVED_KEY, EMPTY_SAVED)
  );
  const [reports, setReports] = useState<OutdatedReport[]>(() =>
    readJsonStorage<OutdatedReport[]>(STORAGE_REPORTS_KEY, [])
  );
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  const [detailItem, setDetailItem] = useState<
    | { type: "room"; data: RoomListing }
    | { type: "hostel"; data: HostelListing }
    | { type: "tiffin"; data: TiffinListing }
    | null
  >(null);

  const [reportTarget, setReportTarget] = useState<{
    itemId: string;
    itemType: "room" | "hostel" | "tiffin";
    itemName: string;
  } | null>(null);

  const [toast, setToast] = useState<string | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<{
    uid: string;
    email: string | null;
  } | null>(null);

  const t = getTranslations(lang);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(saved));
    } catch {
      // Ignore storage errors
    }
    if (firebaseUser && isFirebaseConfigured) {
      persistSavedToFirestore(firebaseUser.uid, saved).catch(() => {
        // Non-blocking sync warning
      });
    }
  }, [saved, firebaseUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REPORTS_KEY, JSON.stringify(reports));
    } catch {
      // Ignore storage errors
    }
  }, [reports]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const toggleSave = (bucket: keyof SavedItemsState, id: string) => {
    setSaved((prev) => {
      const exists = prev[bucket].includes(id);
      const nextList = exists
        ? prev[bucket].filter((item) => item !== id)
        : [...prev[bucket], id];
      showToast(exists ? t.common.remove : t.common.saved);
      return { ...prev, [bucket]: nextList };
    });
  };

  const toggleCompareRoom = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) {
        showToast(
          lang === "hi"
            ? "एक साथ अधिकतम 3 रूम की तुलना करें।"
            : "You can compare up to 3 rooms at once."
        );
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleReportSubmit = (reason: string, details: string) => {
    if (!reportTarget) return;
    const newReport: OutdatedReport = {
      id: `rep-${Date.now()}`,
      itemId: reportTarget.itemId,
      itemType: reportTarget.itemType,
      itemName: reportTarget.itemName,
      reason,
      details,
      submittedAt: new Date().toISOString(),
    };
    setReports((prev) => [newReport, ...prev]);
    showToast(
      lang === "hi"
        ? "रिपोर्ट लोकल डेमो मोड में सहेजी गई।"
        : "Report submitted locally (demo mode)."
    );
  };

  const handleFirebaseSignIn = async () => {
    try {
      const user = await signInWithGoogleOptional();
      if (!user) return;
      setFirebaseUser({ uid: user.uid, email: user.email });
      const cloudSaved = await loadSavedFromFirestore(user.uid);
      if (cloudSaved) {
        setSaved({
          rooms: Array.from(new Set([...saved.rooms, ...cloudSaved.rooms])),
          hostels: Array.from(new Set([...saved.hostels, ...cloudSaved.hostels])),
          tiffin: Array.from(new Set([...saved.tiffin, ...cloudSaved.tiffin])),
          tourist: Array.from(new Set([...saved.tourist, ...cloudSaved.tourist])),
        });
      }
      showToast("Signed in with Google (Firebase sync active).");
    } catch {
      showToast("Firebase sign-in failed or was cancelled.");
    }
  };

  const handleFirebaseSignOut = async () => {
    await signOutOptional();
    setFirebaseUser(null);
    showToast("Signed out. Switched back to local demo storage.");
  };

  const savedRoomSet = useMemo(() => new Set(saved.rooms), [saved.rooms]);
  const savedHostelSet = useMemo(() => new Set(saved.hostels), [saved.hostels]);
  const savedTiffinSet = useMemo(() => new Set(saved.tiffin), [saved.tiffin]);
  const savedTouristSet = useMemo(() => new Set(saved.tourist), [saved.tourist]);
  const reportedIdSet = useMemo(
    () => new Set(reports.map((r) => r.itemId)),
    [reports]
  );

  const savedCount =
    saved.rooms.length +
    saved.hostels.length +
    saved.tiffin.length +
    saved.tourist.length;

  const comparedRooms = useMemo(
    () => SAMPLE_ROOMS.filter((r) => compareIds.includes(r.id)),
    [compareIds]
  );

  const handleNavigate = (next: NavRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex bg-white text-[#0F2942]">
      <Sidebar
        activeRoute={route}
        lang={lang}
        savedCount={savedCount}
        mobileOpen={mobileMenuOpen}
        onNavigate={handleNavigate}
        onToggleLanguage={() => setLang((prev) => (prev === "en" ? "hi" : "en"))}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Clean Mobile Header */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between gap-3 px-4 h-14 bg-white/95 backdrop-blur border-b border-slate-200/80">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="p-2 -ml-2 rounded-lg text-[#0F2942] hover:bg-slate-100"
          >
            <Menu className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => handleNavigate("home")}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1565C0] rounded-lg"
          >
            <BrandLogo lang={lang} size="sm" />
          </button>
          <button
            type="button"
            onClick={() => setLang((prev) => (prev === "en" ? "hi" : "en"))}
            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#F0F7FF] border border-[#CFE4FC] text-[#1565C0] whitespace-nowrap shrink-0"
          >
            {lang === "en" ? "हिंदी" : "EN"}
          </button>
        </header>

        {/* Sleek, Compact, Dismissible Demo Data Disclaimer Bar */}
        {!demoBannerDismissed && (
          <div className="bg-[#EEF6FB] border-b border-[#D6E7F5] px-4 sm:px-8 py-1.5 text-[11px] sm:text-xs text-slate-700">
            <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
                <span className="truncate">{t.demoBanner}</span>
                <button
                  type="button"
                  onClick={() => handleNavigate("about")}
                  className="text-[#1565C0] font-semibold hover:underline whitespace-nowrap shrink-0"
                >
                  {lang === "hi" ? "अधिक जानें" : "Learn more"}
                </button>
              </div>
              <button
                type="button"
                onClick={() => setDemoBannerDismissed(true)}
                aria-label={t.common.close}
                className="p-1 rounded-md text-slate-500 hover:text-[#0F2942] hover:bg-white/70 transition-colors shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Main Content Viewport */}
        <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8">
          <div className="max-w-[1200px] mx-auto">
            {route === "home" && (
              <HomePage
                lang={lang}
                rooms={SAMPLE_ROOMS}
                hostels={SAMPLE_HOSTELS}
                tiffins={SAMPLE_TIFFINS}
                essentials={SAMPLE_ESSENTIALS}
                safetyProfiles={AREA_SAFETY_PROFILES}
                reportedIds={reportedIdSet}
                onNavigate={handleNavigate}
                onInspectRoom={(data) => setDetailItem({ type: "room", data })}
                onInspectHostel={(data) => setDetailItem({ type: "hostel", data })}
                onInspectTiffin={(data) => setDetailItem({ type: "tiffin", data })}
              />
            )}

            {route === "rooms" && (
              <RoomsPage
                lang={lang}
                rooms={SAMPLE_ROOMS}
                savedIds={savedRoomSet}
                reportedIds={reportedIdSet}
                compareIds={compareIds}
                onToggleSave={(id) => toggleSave("rooms", id)}
                onToggleCompare={toggleCompareRoom}
                onClearCompare={() => setCompareIds([])}
                onOpenCompare={() => setCompareModalOpen(true)}
                onInspectRoom={(data) => setDetailItem({ type: "room", data })}
                onReportRoom={(r) =>
                  setReportTarget({
                    itemId: r.id,
                    itemType: "room",
                    itemName: r.title,
                  })
                }
              />
            )}

            {route === "hostels" && (
              <HostelsPage
                lang={lang}
                hostels={SAMPLE_HOSTELS}
                savedIds={savedHostelSet}
                reportedIds={reportedIdSet}
                onToggleSave={(id) => toggleSave("hostels", id)}
                onInspectHostel={(data) => setDetailItem({ type: "hostel", data })}
                onReportHostel={(h) =>
                  setReportTarget({
                    itemId: h.id,
                    itemType: "hostel",
                    itemName: h.name,
                  })
                }
              />
            )}

            {route === "tiffin" && (
              <TiffinPage
                lang={lang}
                tiffins={SAMPLE_TIFFINS}
                savedIds={savedTiffinSet}
                reportedIds={reportedIdSet}
                onToggleSave={(id) => toggleSave("tiffin", id)}
                onInspectTiffin={(data) => setDetailItem({ type: "tiffin", data })}
                onReportTiffin={(tf) =>
                  setReportTarget({
                    itemId: tf.id,
                    itemType: "tiffin",
                    itemName: tf.name,
                  })
                }
              />
            )}

            {route === "explore" && (
              <ExplorePage
                lang={lang}
                essentials={SAMPLE_ESSENTIALS}
                touristPlaces={SAMPLE_TOURIST_PLACES}
                safetyProfiles={AREA_SAFETY_PROFILES}
                savedTouristIds={savedTouristSet}
                onToggleSaveTourist={(id) => toggleSave("tourist", id)}
              />
            )}

            {route === "budget" && (
              <BudgetPage
                lang={lang}
                rooms={SAMPLE_ROOMS}
                tiffins={SAMPLE_TIFFINS}
                hostels={SAMPLE_HOSTELS}
                onInspectRoom={(data) => setDetailItem({ type: "room", data })}
                onInspectHostel={(data) => setDetailItem({ type: "hostel", data })}
                onInspectTiffin={(data) => setDetailItem({ type: "tiffin", data })}
              />
            )}

            {route === "trip" && <TripPlannerPage lang={lang} />}

            {route === "saved" && (
              <SavedPage
                lang={lang}
                saved={saved}
                rooms={SAMPLE_ROOMS}
                hostels={SAMPLE_HOSTELS}
                tiffins={SAMPLE_TIFFINS}
                touristPlaces={SAMPLE_TOURIST_PLACES}
                firebaseConfigured={isFirebaseConfigured}
                userEmail={firebaseUser?.email ?? null}
                onSignIn={handleFirebaseSignIn}
                onSignOut={handleFirebaseSignOut}
                onRemove={(bucket, id) => toggleSave(bucket, id)}
                onInspectRoom={(data) => setDetailItem({ type: "room", data })}
                onInspectHostel={(data) => setDetailItem({ type: "hostel", data })}
                onInspectTiffin={(data) => setDetailItem({ type: "tiffin", data })}
                onNavigate={handleNavigate}
              />
            )}

            {route === "about" && (
              <AboutPage
                lang={lang}
                reports={reports}
                firebaseConfigured={isFirebaseConfigured}
              />
            )}
          </div>
        </main>

        <footer className="border-t border-slate-100 px-4 sm:px-8 py-5 text-xs text-slate-500">
          <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-[#0F2942]">Yaar Madadgar</strong> · Team VISION X · HackTheWinter 2027 (Open Innovation)
            </span>
            <span>Sample demo dataset · Verify prices &amp; availability locally</span>
          </div>
        </footer>
      </div>

      {/* Modals */}
      <DetailModal
        item={detailItem}
        lang={lang}
        isSaved={
          detailItem
            ? detailItem.type === "room"
              ? savedRoomSet.has(detailItem.data.id)
              : detailItem.type === "hostel"
              ? savedHostelSet.has(detailItem.data.id)
              : savedTiffinSet.has(detailItem.data.id)
            : false
        }
        isReported={detailItem ? reportedIdSet.has(detailItem.data.id) : false}
        reportedCountForArea={reports.length}
        essentials={SAMPLE_ESSENTIALS}
        safetyProfiles={AREA_SAFETY_PROFILES}
        onClose={() => setDetailItem(null)}
        onToggleSave={() => {
          if (!detailItem) return;
          const bucket =
            detailItem.type === "room"
              ? "rooms"
              : detailItem.type === "hostel"
              ? "hostels"
              : "tiffin";
          toggleSave(bucket, detailItem.data.id);
        }}
        onOpenReport={() => {
          if (!detailItem) return;
          setReportTarget({
            itemId: detailItem.data.id,
            itemType: detailItem.type,
            itemName:
              detailItem.type === "room"
                ? detailItem.data.title
                : detailItem.data.name,
          });
        }}
      />

      <ReportModal
        open={Boolean(reportTarget)}
        itemName={reportTarget?.itemName ?? ""}
        itemType={reportTarget?.itemType ?? "room"}
        lang={lang}
        onClose={() => setReportTarget(null)}
        onSubmit={handleReportSubmit}
      />

      <CompareModal
        open={compareModalOpen}
        rooms={comparedRooms}
        essentials={SAMPLE_ESSENTIALS}
        reportedIds={reportedIdSet}
        lang={lang}
        onClose={() => setCompareModalOpen(false)}
        onRemoveRoom={(id) => {
          setCompareIds((prev) => {
            const next = prev.filter((item) => item !== id);
            if (next.length < 2) setCompareModalOpen(false);
            return next;
          });
        }}
      />

      {/* Lightweight Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#0F2942] text-white text-xs font-medium px-4 py-2.5 shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
