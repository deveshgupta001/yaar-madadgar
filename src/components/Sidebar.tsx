import {
  Bookmark,
  Building2,
  Calculator,
  Compass,
  Home,
  Hotel,
  Info,
  Languages,
  Map as MapIcon,
  UtensilsCrossed,
  X,
} from "lucide-react";
import type { Language, NavRoute } from "../types";
import { getTranslations } from "../i18n/translations";

interface SidebarProps {
  activeRoute: NavRoute;
  lang: Language;
  savedCount: number;
  mobileOpen: boolean;
  onNavigate: (route: NavRoute) => void;
  onToggleLanguage: () => void;
  onCloseMobile: () => void;
}

const NAV_ITEMS: Array<{
  route: NavRoute;
  icon: typeof Home;
}> = [
  { route: "home", icon: Home },
  { route: "rooms", icon: Building2 },
  { route: "hostels", icon: Hotel },
  { route: "tiffin", icon: UtensilsCrossed },
  { route: "explore", icon: MapIcon },
  { route: "budget", icon: Calculator },
  { route: "trip", icon: Compass },
  { route: "saved", icon: Bookmark },
  { route: "about", icon: Info },
];

export function Sidebar({
  activeRoute,
  lang,
  savedCount,
  mobileOpen,
  onNavigate,
  onToggleLanguage,
  onCloseMobile,
}: SidebarProps) {
  const t = getTranslations(lang);

  const navContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200/90 w-[252px]">
      <div className="flex items-center justify-between px-5 h-16 border-b border-slate-100 shrink-0">
        <button
          type="button"
          onClick={() => {
            onNavigate("home");
            onCloseMobile();
          }}
          className="font-display text-xl font-extrabold tracking-tight whitespace-nowrap shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63DC] rounded-md"
        >
          <span className="text-[#0F2942]">{t.brandPart1}</span>{" "}
          <span className="text-[#1D63DC]">{t.brandPart2}</span>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label={t.common.close}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Main navigation">
        {NAV_ITEMS.map(({ route, icon: Icon }) => {
          const isActive = activeRoute === route;
          return (
            <button
              key={route}
              type="button"
              onClick={() => {
                onNavigate(route);
                onCloseMobile();
              }}
              className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D63DC] ${
                isActive
                  ? "bg-[#EBF3FB] text-[#1D63DC]"
                  : "text-slate-600 hover:bg-slate-50 hover:text-[#0F2942]"
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-[#1D63DC]" : "text-slate-400"
                  }`}
                />
                <span className="truncate">{t.nav[route]}</span>
              </span>
              {route === "saved" && savedCount > 0 && (
                <span className="text-xs font-mono tabular-nums text-[#1D63DC] font-semibold">
                  {savedCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100 space-y-3 shrink-0">
        <button
          type="button"
          onClick={onToggleLanguage}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-slate-200 bg-[#F4F8FC] text-sm font-medium text-[#0F2942] hover:bg-[#E8F1FA] transition-colors min-h-[42px]"
        >
          <Languages className="w-4 h-4 text-[#1D63DC] shrink-0" />
          <span className="whitespace-nowrap">
            {lang === "en" ? "हिंदी में बदलें" : "Switch to English"}
          </span>
        </button>

        <div className="text-[11px] text-slate-500 leading-relaxed px-1">
          HackTheWinter 2027 · Team VISION X
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block sticky top-0 h-screen shrink-0">
        {navContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F2942]/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full shadow-2xl">{navContent}</div>
        </div>
      )}
    </>
  );
}
