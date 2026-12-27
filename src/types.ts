export type Language = "en" | "hi";

export type NavRoute =
  | "home"
  | "rooms"
  | "hostels"
  | "tiffin"
  | "explore"
  | "budget"
  | "trip"
  | "saved"
  | "about";

export type VerificationStatus =
  | "unverified_demo"
  | "pending_verification"
  | "community_reported";

export type AvailabilityStatus =
  | "sample_available"
  | "sample_limited"
  | "sample_waitlist"
  | "needs_confirmation";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface RoomListing {
  id: string;
  title: string;
  city: string;
  state: string;
  area: string;
  address: string;
  monthlyRent: number;
  deposit: number;
  roomType: "Single Room" | "Shared Room" | "1 RK" | "1 BHK";
  furnishing: "Furnished" | "Semi-Furnished" | "Unfurnished";
  facilities: string[];
  description: string;
  contactPhone: string;
  contactName: string;
  availability: AvailabilityStatus;
  verificationStatus: VerificationStatus;
  lastUpdated: string;
  coordinates: Coordinates;
  imageUrl?: string;
  visualKey?: string;
  genderPreference: "Any" | "Boys" | "Girls" | "Students" | "Family";
}

export interface HostelListing {
  id: string;
  name: string;
  city: string;
  state: string;
  area: string;
  address: string;
  monthlyFee: number;
  admissionFee: number;
  sharingType: "Single" | "Double" | "Triple" | "Mixed";
  gender: "Boys" | "Girls" | "Co-ed";
  mealsIncluded: boolean;
  facilities: string[];
  description: string;
  contactPhone: string;
  wardenName: string;
  availability: AvailabilityStatus;
  verificationStatus: VerificationStatus;
  lastUpdated: string;
  coordinates: Coordinates;
  imageUrl?: string;
  visualKey?: string;
}

export interface TiffinListing {
  id: string;
  name: string;
  city: string;
  state: string;
  area: string;
  address: string;
  monthlyPrice: number;
  singleMealPrice: number;
  mealType: "Pure Veg" | "Veg & Non-Veg" | "Jain Option";
  mealsPerDay: "1 Meal (Lunch/Dinner)" | "2 Meals (Lunch + Dinner)" | "3 Meals";
  deliveryAvailable: boolean;
  timings: string;
  description: string;
  contactPhone: string;
  availability: AvailabilityStatus;
  verificationStatus: VerificationStatus;
  lastUpdated: string;
  coordinates: Coordinates;
  imageUrl?: string;
  visualKey?: string;
}

export type PlaceCategory =
  | "hospital"
  | "clinic"
  | "medical_store"
  | "stationery"
  | "mp_online"
  | "bank"
  | "market"
  | "hotel"
  | "restaurant"
  | "transport";

export interface EssentialPlace {
  id: string;
  name: string;
  category: PlaceCategory;
  city: string;
  state?: string;
  area: string;
  address: string;
  timings: string;
  notes: string;
  coordinates: Coordinates;
}

export interface TouristAttraction {
  id: string;
  name: string;
  city: string;
  state: string;
  category: string;
  description: string;
  bestTime: string;
  estimatedEntryFee: string;
  coordinates: Coordinates;
  imageUrl?: string;
  visualKey?: string;
}

export interface AreaSafetyProfile {
  city: string;
  area: string;
  streetLightingStatus: string;
  publicTransportNotes: string;
  verifiedReportsCount: number;
  dataLimitationNote: string;
  lastReviewed: string;
}

export interface OutdatedReport {
  id: string;
  itemId: string;
  itemType: "room" | "hostel" | "tiffin";
  itemName: string;
  reason: string;
  details: string;
  submittedAt: string;
}

export interface SavedItemsState {
  rooms: string[];
  hostels: string[];
  tiffin: string[];
  tourist: string[];
}

export interface TripScheduleItem {
  timeSlot: string;
  activity: string;
  location: string;
  transport: string;
  estimatedCost: number;
  notes: string;
}

export interface TripDayPlan {
  dayNumber: number;
  title: string;
  dayEstimatedCost: number;
  schedule: TripScheduleItem[];
  foodSuggestions: {
    meal: string;
    suggestion: string;
    estimatedCost: number;
  }[];
}

export interface TripPlanResult {
  destination: string;
  totalDays: number;
  totalBudget: number;
  estimatedTotalCost: number;
  remainingBudget: number;
  currency: string;
  summary: string;
  budgetBreakdown: {
    stay: number;
    food: number;
    localTransport: number;
    entryTicketsAndActivities: number;
    buffer: number;
  };
  transportTips: string[];
  days: TripDayPlan[];
  confirmationNote: string;
}
