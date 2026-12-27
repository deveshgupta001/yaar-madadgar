import { Bookmark, Trash2 } from "lucide-react";
import type {
  HostelListing,
  Language,
  NavRoute,
  RoomListing,
  SavedItemsState,
  TiffinListing,
  TouristAttraction,
} from "../types";
import { getTranslations } from "../i18n/translations";
import { formatINR } from "../utils/geo";

interface SavedPageProps {
  lang: Language;
  saved: SavedItemsState;
  rooms: RoomListing[];
  hostels: HostelListing[];
  tiffins: TiffinListing[];
  touristPlaces: TouristAttraction[];
  firebaseConfigured: boolean;
  userEmail: string | null;
  onSignIn: () => void;
  onSignOut: () => void;
  onRemove: (bucket: keyof SavedItemsState, id: string) => void;
  onInspectRoom: (room: RoomListing) => void;
  onInspectHostel: (hostel: HostelListing) => void;
  onInspectTiffin: (tiffin: TiffinListing) => void;
  onNavigate: (route: NavRoute) => void;
}

export function SavedPage({
  lang,
  saved,
  rooms,
  hostels,
  tiffins,
  touristPlaces,
  firebaseConfigured,
  userEmail,
  onSignIn,
  onSignOut,
  onRemove,
  onInspectRoom,
  onInspectHostel,
  onInspectTiffin,
  onNavigate,
}: SavedPageProps) {
  const t = getTranslations(lang);

  const savedRooms = rooms.filter((r) => saved.rooms.includes(r.id));
  const savedHostels = hostels.filter((h) => saved.hostels.includes(h.id));
  const savedTiffins = tiffins.filter((tf) => saved.tiffin.includes(tf.id));
  const savedTourist = touristPlaces.filter((tp) => saved.tourist.includes(tp.id));

  const totalSaved =
    savedRooms.length +
    savedHostels.length +
    savedTiffins.length +
    savedTourist.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2942]">
            {t.saved.title}
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl">{t.saved.subtitle}</p>
        </div>

        <div className="flex flex-col sm:items-end gap-2">
          <div className="text-xs font-medium text-slate-600 bg-[#F4F8FC] border border-[#DCEAF8] rounded-xl px-3.5 py-2">
            {firebaseConfigured && userEmail
              ? `${t.saved.storageFirebase} (${userEmail})`
              : t.saved.storageDemo}
          </div>
          {firebaseConfigured &&
            (userEmail ? (
              <button
                type="button"
                onClick={onSignOut}
                className="text-xs font-medium text-slate-600 hover:text-[#0F2942] underline"
              >
                {t.saved.signOutBtn}
              </button>
            ) : (
              <button
                type="button"
                onClick={onSignIn}
                className="px-3.5 py-2 rounded-xl bg-[#1D63DC] text-white text-xs font-semibold hover:bg-[#1751B8]"
              >
                {t.saved.signInBtn}
              </button>
            ))}
        </div>
      </div>

      {totalSaved === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-12 text-center space-y-3">
          <Bookmark className="w-8 h-8 text-slate-400 mx-auto" />
          <h2 className="text-base font-semibold text-[#0F2942]">
            {t.saved.emptyTitle}
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto">
            {t.saved.emptyHint}
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => onNavigate("rooms")}
              className="px-4 py-2 rounded-xl bg-[#1D63DC] text-white text-xs font-semibold"
            >
              {t.nav.rooms}
            </button>
            <button
              type="button"
              onClick={() => onNavigate("explore")}
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-[#0F2942] text-xs font-semibold"
            >
              {t.nav.explore}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {savedRooms.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="text-base font-bold text-[#0F2942]">
                {t.home.areaRooms} ({savedRooms.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {savedRooms.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => onInspectRoom(r)}
                      className="text-left min-w-0 flex-1"
                    >
                      <div className="text-sm font-bold text-[#0F2942] truncate">
                        {r.title}
                      </div>
                      <div className="text-xs text-slate-500 tabular-nums">
                        {r.area}, {r.city} · {formatINR(r.monthlyRent)}
                        {t.common.perMonth}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove("rooms", r.id)}
                      aria-label={t.common.remove}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {savedHostels.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="text-base font-bold text-[#0F2942]">
                {t.home.areaHostels} ({savedHostels.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {savedHostels.map((h) => (
                  <div
                    key={h.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => onInspectHostel(h)}
                      className="text-left min-w-0 flex-1"
                    >
                      <div className="text-sm font-bold text-[#0F2942] truncate">
                        {h.name}
                      </div>
                      <div className="text-xs text-slate-500 tabular-nums">
                        {h.area}, {h.city} · {formatINR(h.monthlyFee)}
                        {t.common.perMonth}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove("hostels", h.id)}
                      aria-label={t.common.remove}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {savedTiffins.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="text-base font-bold text-[#0F2942]">
                {t.home.areaTiffin} ({savedTiffins.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {savedTiffins.map((tf) => (
                  <div
                    key={tf.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => onInspectTiffin(tf)}
                      className="text-left min-w-0 flex-1"
                    >
                      <div className="text-sm font-bold text-[#0F2942] truncate">
                        {tf.name}
                      </div>
                      <div className="text-xs text-slate-500 tabular-nums">
                        {tf.area}, {tf.city} · {formatINR(tf.monthlyPrice)}
                        {t.common.perMonth}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove("tiffin", tf.id)}
                      aria-label={t.common.remove}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {savedTourist.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="text-base font-bold text-[#0F2942]">
                {t.explore.tabTourist} ({savedTourist.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {savedTourist.map((tp) => (
                  <div
                    key={tp.id}
                    className="rounded-xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate("explore")}
                      className="text-left min-w-0 flex-1"
                    >
                      <div className="text-sm font-bold text-[#0F2942] truncate">
                        {tp.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {tp.city}, {tp.state} · {tp.category}
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove("tourist", tp.id)}
                      aria-label={t.common.remove}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
