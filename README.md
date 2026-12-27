# Yaar Madadgar — HackTheWinter 2027

**Team:** VISION X  
**Track:** Open Innovation  
**Purpose:** Help students, newcomers, working professionals, and visitors discover rental rooms, hostels, tiffin services, essential nearby places, and tourist attractions with budget matching and AI trip planning.

## Features Working Without External API Keys (Demo Mode)
1. **Room Rent Search** — Filter by city, area, rent cap, room type, furnishing, and facilities; sort by rent or last-updated date.
2. **Hostel Finder** — Filter by city, fee cap, gender/category, and meals-included toggle.
3. **Tiffin Centre Finder** — Filter by city, monthly price, meal type (Pure Veg, Jain, Veg & Non-Veg), and delivery availability.
4. **Area-wise All-in-One Search** — Search a locality on Home to view matching rooms, hostels, tiffin services, nearby essentials, and transparent area indicators together.
5. **Smart Budget Matcher** — Strictly recommends Room + Tiffin pairs and Hostel options whose total monthly cost never exceeds the entered budget.
6. **Location Explorer** — Interactive Leaflet + OpenStreetMap map with essential place categories, search, and consent-based current location calculating approximate straight-line distances.
7. **Tourist Place Discovery** — Search sample attractions by city, state, or keyword and jump to their map marker.
8. **Price and Details** — Detailed modal showing monthly cost, deposit/admission fees, facilities, contacts, timings, and nearby approximate straight-line distances.
9. **Verification Status & Report Outdated** — Honest demo verification labels, last-updated dates, and a working Report Outdated modal persisted locally.
10. **Room Comparison** — Select 2–3 rooms to compare rent, deposit, furnishing, facilities, availability, and distances side by side.
11. **Safety Information Panel** — Transparent underlying indicators (nearest hospital/clinic distance, lighting data limitation, transport notes, report count) with zero fabricated safety scores.
12. **Hindi + English Toggle** — Working language switch persisted across sessions.
13. **Save & Favourites** — Bookmark rooms, hostels, tiffin centres, and tourist places in `localStorage` (with optional Firebase sync when configured).

## Features Requiring API Keys / Optional Setup
- **14. AI Trip Planner (`POST /api/trip-planner`)**: Uses server-side `@google/genai` (`gemini-helium`). Requires `GEMINI_API_KEY` set in server environment variables or AI Studio Secrets.
- **Optional Firebase Auth & Firestore**: Set `VITE_FIREBASE_*` keys from `.env.example` to enable Google Sign-In and cloud sync of Saved items across devices.

## Run Locally
```bash
npm install
cp .env.example .env
# Add GEMINI_API_KEY in .env for the AI Trip Planner
npm run dev
```
The app runs at `http://localhost:3000`.

## Export, GitHub & Deploy
1. Push or export this project to GitHub.
2. Connect the repository to a Node.js-capable host (e.g., Cloud Run, Render, or Railway).
3. Configure `GEMINI_API_KEY` (required for AI Trip Planner) and optional `VITE_FIREBASE_*` env vars.
4. Build with `npm run build` and run with your server runtime (`tsx server.ts` / Node).

## Manual Testing Checklist (All 14 Features)
- [ ] Room Rent Search filters & sorting
- [ ] Hostel Finder meals & category filters
- [ ] Tiffin Finder delivery & meal type filters
- [ ] Area-wise All-in-One Search on Home
- [ ] Smart Budget Matcher never exceeds entered budget
- [ ] Location Explorer Leaflet map & geolocation consent/fallback
- [ ] Tourist Place Discovery search & Show on Map
- [ ] Price & Details modal with contact and distances
- [ ] Report Outdated modal updates listing status
- [ ] Side-by-Side Room Comparison for 2–3 rooms
- [ ] Safety Information panel shows transparent indicators only
- [ ] Hindi / English toggle switches UI copy
- [ ] Save & Favourites persist across browser refresh
- [ ] AI Trip Planner generates structured itinerary (with `GEMINI_API_KEY`)

## Known Limitations
- Listings are clearly marked **DEMO DATA** and are not live-verified.
- Distances are approximate straight-line (Haversine) distances, not road distances.
- No live municipal lighting, crime feed, or KYC verification backend is connected.
- Gemini trip estimates require local confirmation before travel.
