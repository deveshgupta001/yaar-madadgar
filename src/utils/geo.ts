import type { Coordinates, EssentialPlace, PlaceCategory } from "../types";

/**
 * Computes approximate straight-line (Haversine) distance in kilometers.
 * Always label UI distances as approximate straight-line distances, not road distances.
 */
export function haversineKm(a: Coordinates, b: Coordinates): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const sinDLat = Math.sin(dLat / 2);
  const sinDLng = Math.sin(dLng / 2);
  const h =
    sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLng * sinDLng;
  return 2 * R * Math.asin(Math.sqrt(Math.min(1, h)));
}

export function formatDistanceKm(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }
  return `${km.toFixed(1)} km`;
}

export function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function getNearestByCategory(
  origin: Coordinates,
  places: EssentialPlace[],
  categories: PlaceCategory[]
): { place: EssentialPlace; distanceKm: number } | null {
  let best: { place: EssentialPlace; distanceKm: number } | null = null;
  for (const place of places) {
    if (!categories.includes(place.category)) continue;
    const distanceKm = haversineKm(origin, place.coordinates);
    if (!best || distanceKm < best.distanceKm) {
      best = { place, distanceKm };
    }
  }
  return best;
}

export function getNearbyPlaces(
  origin: Coordinates,
  places: EssentialPlace[],
  limit = 6
): Array<{ place: EssentialPlace; distanceKm: number }> {
  return places
    .map((place) => ({ place, distanceKm: haversineKm(origin, place.coordinates) }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit);
}
