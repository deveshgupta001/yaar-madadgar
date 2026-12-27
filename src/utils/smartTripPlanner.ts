import type { TripDayPlan, TripPlanResult } from "../types";

interface CitySpot {
  name: string;
  area: string;
  transport: string;
  note: string;
  entryCost: number;
}

interface CityKnowledge {
  displayName: string;
  stayLabel: string;
  localTransportLabel: string;
  transportTips: string[];
  spots: CitySpot[];
  breakfasts: string[];
  lunches: string[];
  dinners: string[];
}

const CITY_DB: Record<string, CityKnowledge> = {
  bhopal: {
    displayName: "Bhopal",
    stayLabel: "Budget guesthouse / dorm near MP Nagar or Habibganj",
    localTransportLabel: "City bus / shared auto",
    transportTips: [
      "Use BCLL city buses and shared autos between MP Nagar, New Market, and Upper Lake (₹15–₹40 per ride).",
      "For Sanchi or Bhimbetka day trips, early morning trains or state buses keep fares under ₹120 round-trip.",
      "Keep buffer cash for boat rides and small snacks along VIP Road promenade.",
    ],
    spots: [
      {
        name: "Bhojtal (Upper Lake) & Boat Club",
        area: "VIP Road",
        transport: "Shared auto / city bus",
        note: "Lakeside morning walk, scenic views, optional boating.",
        entryCost: 80,
      },
      {
        name: "Van Vihar National Park",
        area: "Shyamla Hills",
        transport: "Auto from Boat Club",
        note: "Lush green lakeside park; check weekly closure day locally.",
        entryCost: 40,
      },
      {
        name: "Birla Mandir & Archaeological Museum",
        area: "Arera Hills",
        transport: "City bus / auto",
        note: "Hilltop temple views over New Bhopal and Lower Lake.",
        entryCost: 20,
      },
      {
        name: "Tribal Museum (Janjatiya Sangrahalaya)",
        area: "Shyamla Hills",
        transport: "Shared auto",
        note: "Celebrated cultural museum showcasing MP tribal art.",
        entryCost: 20,
      },
      {
        name: "Sanchi Stupa Day Excursion",
        area: "Sanchi (~46 km)",
        transport: "Local train / MP bus",
        note: "UNESCO ancient Buddhist stupa complex and gateways.",
        entryCost: 40,
      },
      {
        name: "Bhimbetka Rock Shelters",
        area: "Obedullaganj Road (~45 km)",
        transport: "Bus / shared cab",
        note: "Prehistoric cave paintings nestled in sandstone hills.",
        entryCost: 25,
      },
      {
        name: "New Market & Shahpura Lake",
        area: "TT Nagar / Shahpura",
        transport: "City bus / walk",
        note: "Evening stroll, street food, and local shopping.",
        entryCost: 0,
      },
    ],
    breakfasts: ["Poha-Jalebi & chai near MP Nagar", "Aloo paratha at local stall near New Market"],
    lunches: ["Homestyle Veg Thali at Bhojnalaya", "Dal-roti combo near DB Mall Road"],
    dinners: ["Bhopali street snacks & khichdi at 10 No. Market", "Simple North Indian thali near Habibganj"],
  },
  indore: {
    displayName: "Indore",
    stayLabel: "Student hostel / budget lodge near Bhawarkua or Railway Station",
    localTransportLabel: "iBus (BRTS) / e-rickshaw",
    transportTips: [
      "Use Indore's BRTS iBus corridor for quick low-cost travel from Bhawarkua to Vijay Nagar (₹10–₹25).",
      "Walk through the old city loop connecting Rajwada, Krishnapura Chhatris, and Sarafa Bazaar.",
    ],
    spots: [
      {
        name: "Rajwada Palace & Courtyard",
        area: "Old Indore",
        transport: "iBus + e-rickshaw",
        note: "Seven-story Holkar heritage landmark in central Indore.",
        entryCost: 20,
      },
      {
        name: "Lal Bagh Palace",
        area: "Kesar Bagh Road",
        transport: "City bus / auto",
        note: "Grand historical estate and manicured garden lawns.",
        entryCost: 20,
      },
      {
        name: "Chappan Dukan Food Walk",
        area: "New Palasia",
        transport: "iBus / shared auto",
        note: "Famous food street known for clean, affordable snacks.",
        entryCost: 0,
      },
      {
        name: "Sarafa Night Market",
        area: "Near Rajwada",
        transport: "Walk from Rajwada",
        note: "Iconic evening street food experience (opens after 8 PM).",
        entryCost: 0,
      },
      {
        name: "Patalpani Waterfall Excursion",
        area: "Mhow Road (~35 km)",
        transport: "Local bus / shared vehicle",
        note: "Scenic gorge and greenery; best viewed post-monsoon or winter.",
        entryCost: 20,
      },
      {
        name: "Khajrana Ganesh Temple",
        area: "Khajrana",
        transport: "Shared auto / city bus",
        note: "Well-known peaceful temple complex with tidy surroundings.",
        entryCost: 0,
      },
    ],
    breakfasts: ["Indori Poha, Sev & Jalebi", "Moong bhajiya & chai near Palasia"],
    lunches: ["Unlimited veg thali near Bhawarkua", "Dal-bafla lunch at local mess"],
    dinners: ["Evening snacks at Chappan Dukan / Sarafa", "Budget roti-sabzi dinner near station"],
  },
  jaipur: {
    displayName: "Jaipur",
    stayLabel: "Budget hostel / Zostel dorm or lodge near Sindhi Camp / Bani Park",
    localTransportLabel: "Jaipur Metro / e-rickshaw / JCTSL bus",
    transportTips: [
      "Use Jaipur Metro and JCTSL low-floor buses to reach Old City gates cheaply (₹10–₹30).",
      "Consider checking the composite student monument ticket counter if visiting multiple forts.",
    ],
    spots: [
      {
        name: "Hawa Mahal (Palace of Winds)",
        area: "Badi Choupad",
        transport: "Jaipur Metro + walk",
        note: "Morning light highlights the pink sandstone jharokha facade.",
        entryCost: 50,
      },
      {
        name: "City Palace Exterior & Jantar Mantar",
        area: "Old City",
        transport: "Walk from Hawa Mahal",
        note: "Astronomical observatory and historic walled-city lanes.",
        entryCost: 50,
      },
      {
        name: "Amber Fort",
        area: "Amer Road (~11 km)",
        transport: "AC1/No.29 city bus",
        note: "Hilltop Rajput fort with sweeping views over Maota Lake.",
        entryCost: 100,
      },
      {
        name: "Jal Mahal Viewpoint",
        area: "Man Sagar Lake",
        transport: "City bus on Amber return",
        note: "Scenic lakeside promenade stop — free entry to viewpoint.",
        entryCost: 0,
      },
      {
        name: "Nahargarh Fort Sunset Point",
        area: "Aravalli Hills",
        transport: "Shared auto / local hike",
        note: "Panoramic sunset view across the Pink City skyline.",
        entryCost: 50,
      },
      {
        name: "Bapu Bazaar & Johari Market",
        area: "Pink City",
        transport: "E-rickshaw / walk",
        note: "Browse Rajasthani textiles, footwear, and street snacks.",
        entryCost: 0,
      },
    ],
    breakfasts: ["Pyaaz kachori & masala chai near Badi Choupad", "Poha / paratha near Sindhi Camp"],
    lunches: ["Rajasthani dal-baati-churma thali", "Budget veg meal at Bhojnalaya"],
    dinners: ["Lassi & street dinner at MI Road", "Simple thali near Bani Park"],
  },
  delhi: {
    displayName: "Delhi",
    stayLabel: "Budget hostel / dorm near Paharganj, Karol Bagh, or Laxmi Nagar",
    localTransportLabel: "Delhi Metro / DTC bus",
    transportTips: [
      "Buy a Delhi Metro Tourist Card or use smart card/QR for fast, traffic-free travel across major landmarks.",
      "Cluster sights by Metro line (Yellow Line for Old Delhi & Qutub Minar; Violet Line for Humayun's Tomb).",
    ],
    spots: [
      {
        name: "India Gate & Kartavya Path",
        area: "Central Delhi",
        transport: "Central Secretariat Metro",
        note: "Open public promenade ideal for morning or evening walks.",
        entryCost: 0,
      },
      {
        name: "Red Fort (Lal Qila)",
        area: "Old Delhi",
        transport: "Lal Qila Metro (Violet)",
        note: "Historic Mughal fort; closed on Mondays.",
        entryCost: 50,
      },
      {
        name: "Qutub Minar Complex",
        area: "Mehrauli",
        transport: "Qutab Minar Metro (Yellow)",
        note: "UNESCO sandstone minaret and serene garden ruins.",
        entryCost: 40,
      },
      {
        name: "Humayun's Tomb",
        area: "Nizamuddin",
        transport: "JLN Stadium Metro",
        note: "Symmetrical Mughal garden tomb and peaceful walkways.",
        entryCost: 40,
      },
      {
        name: "Connaught Place & Jantar Mantar",
        area: "Central Delhi",
        transport: "Rajiv Chowk Metro",
        note: "Circular colonial market, bookstores, and budget cafes.",
        entryCost: 25,
      },
      {
        name: "Chandni Chowk & Jama Masjid",
        area: "Old Delhi",
        transport: "Chawri Bazar Metro",
        note: "Heritage bazaar famous for street food and spices.",
        entryCost: 0,
      },
    ],
    breakfasts: ["Chole bhature or aloo paratha in Paharganj", "South Indian breakfast near CP"],
    lunches: ["Student meal thali near Karol Bagh", "Rajma-chawal combo near Mandi House"],
    dinners: ["Chandni Chowk evening food walk", "Simple home-style thali near metro"],
  },
  mumbai: {
    displayName: "Mumbai",
    stayLabel: "Backpacker hostel / budget lodge near Andheri, Dadar, or Colaba",
    localTransportLabel: "Mumbai Local Train / BEST bus / Metro",
    transportTips: [
      "Use Mumbai Local Trains (off-peak hours) and BEST buses to move south-to-north for ₹10–₹25.",
      "Share black-and-yellow taxis in South Mumbai when traveling short distances from stations.",
    ],
    spots: [
      {
        name: "Gateway of India & Colaba Causeway",
        area: "Colaba",
        transport: "Local to Churchgate + BEST bus",
        note: "Iconic seafront arch and lively street-shopping lane.",
        entryCost: 0,
      },
      {
        name: "Marine Drive Promenade",
        area: "Nariman Point",
        transport: "Walk from Churchgate",
        note: "Classic Arabian Sea sunset curve; completely free.",
        entryCost: 0,
      },
      {
        name: "CSMT Heritage Station & Kala Ghoda",
        area: "Fort",
        transport: "Local train to CSMT",
        note: "Gothic architecture, art galleries, and quiet cafes.",
        entryCost: 0,
      },
      {
        name: "Bandra Bandstand & Carter Road",
        area: "Bandra West",
        transport: "Local to Bandra + shared auto",
        note: "Coastal promenade with cafes and sea breeze.",
        entryCost: 0,
      },
      {
        name: "Sanjay Gandhi National Park",
        area: "Borivali East",
        transport: "Western Line to Borivali",
        note: "Urban forest reserve with cycling and Kanheri Caves trail.",
        entryCost: 85,
      },
      {
        name: "Juhu Beach Evening Walk",
        area: "Juhu",
        transport: "BEST bus from Andheri/Vile Parle",
        note: "Classic Mumbai street snacks by the shore.",
        entryCost: 0,
      },
    ],
    breakfasts: ["Vada pav & cutting chai near station", "Idli-sambar at Udupi canteen"],
    lunches: ["Gujarati / Maharashtrian thali in Dadar", "Affordable rice-dal meal box"],
    dinners: ["Pav bhaji or dosa near Girgaon/Juhu", "Local mess dinner near stay"],
  },
  uttarakhand: {
    displayName: "Uttarakhand (Dehradun · Rishikesh · Nainital)",
    stayLabel: "Ashram dorm / student hostel in Tapovan, Dehradun, or Mallital",
    localTransportLabel: "Vikram shared auto / Uttarakhand Roadways bus",
    transportTips: [
      "Use shared Vikram autos in Dehradun & Rishikesh and state buses between Haridwar, Rishikesh, and Nainital (₹50–₹250).",
      "Carry a light jacket even in pleasant months as hill evenings cool rapidly.",
    ],
    spots: [
      {
        name: "Robber's Cave (Guchhupani)",
        area: "Dehradun",
        transport: "Shared Vikram auto",
        note: "Unique river cave gorge in the Shivalik foothills.",
        entryCost: 35,
      },
      {
        name: "Sahastradhara Sulphur Springs",
        area: "Dehradun",
        transport: "City bus / shared Vikram",
        note: "Waterfalls and mountain valley views near Dehradun.",
        entryCost: 0,
      },
      {
        name: "Triveni Ghat Evening Ganga Aarti",
        area: "Rishikesh",
        transport: "Shared auto / walk",
        note: "Serene riverfront aarti held daily at sunset.",
        entryCost: 0,
      },
      {
        name: "Laxman Jhula / Ram Jhula & Cafes",
        area: "Tapovan, Rishikesh",
        transport: "Walk / e-rickshaw",
        note: "Riverbanks, yoga hubs, and budget Himalayan cafes.",
        entryCost: 0,
      },
      {
        name: "Naini Lake Promenade & Boating",
        area: "Nainital",
        transport: "Shared taxi from Kathgodam",
        note: "Emerald hill lake framed by misty green peaks.",
        entryCost: 160,
      },
      {
        name: "Snow View Point & Naina Devi Temple",
        area: "Mallital, Nainital",
        transport: "Walk / local ropeway",
        note: "Scenic lakeside temple and panoramic Himalayan ridge views.",
        entryCost: 50,
      },
    ],
    breakfasts: ["Aloo paratha & ginger chai at hill stall", "Bun maska & Maggi near riverfront"],
    lunches: ["Garhwali thali / rajma-chawal", "Pure veg meal at Rishikesh ashram canteen"],
    dinners: ["Hot momos & vegetable thukpa", "Simple dal-roti-sabzi dinner near stay"],
  },
};

function matchCityKnowledge(destination: string): CityKnowledge {
  const key = destination.trim().toLowerCase();
  if (key.includes("bhopal")) return CITY_DB.bhopal;
  if (key.includes("indore")) return CITY_DB.indore;
  if (key.includes("jaipur")) return CITY_DB.jaipur;
  if (key.includes("delhi") || key.includes("new delhi") || key.includes("ncr")) return CITY_DB.delhi;
  if (key.includes("mumbai") || key.includes("bombay")) return CITY_DB.mumbai;
  if (
    key.includes("uttarakhand") ||
    key.includes("dehradun") ||
    key.includes("rishikesh") ||
    key.includes("nainital") ||
    key.includes("mussoorie") ||
    key.includes("haridwar")
  ) {
    return {
      ...CITY_DB.uttarakhand,
      displayName: destination.trim(),
    };
  }

  const label = destination.trim() || "Your Destination";
  return {
    displayName: label,
    stayLabel: `Budget guesthouse, hostel dorm, or homestay in central ${label}`,
    localTransportLabel: "City bus / shared auto / metro",
    transportTips: [
      `Use local public buses, metro, or shared autos in ${label} to stay well under your travel cap.`,
      "Book stays near the railway station or main bus stand to cut transfer costs.",
      "Pre-check opening hours and weekly closure days of local monuments.",
    ],
    spots: [
      {
        name: `${label} Old City & Main Heritage Square`,
        area: "City Centre",
        transport: "Walk / shared auto",
        note: "Explore historic architecture, local markets, and photography spots.",
        entryCost: 20,
      },
      {
        name: `${label} Public Park / Waterfront Promenade`,
        area: "Scenic Zone",
        transport: "City bus / shared auto",
        note: "Calm morning or sunset outdoor space with local tea stalls.",
        entryCost: 0,
      },
      {
        name: `${label} State Museum or Cultural Gallery`,
        area: "Central District",
        transport: "Shared auto",
        note: "Learn local history, crafts, and regional traditions.",
        entryCost: 40,
      },
      {
        name: `${label} Prominent Temple / Landmark Viewpoint`,
        area: "Hilltop / Old Town",
        transport: "City bus / auto",
        note: "Popular community landmark offering scenic skyline views.",
        entryCost: 0,
      },
      {
        name: `${label} Local Bazaar & Food Street`,
        area: "Main Market",
        transport: "Walk / e-rickshaw",
        note: "Affordable street food, regional snacks, and everyday shopping.",
        entryCost: 0,
      },
      {
        name: `${label} Nearby Nature / Day Excursion`,
        area: "Outskirts (~15–30 km)",
        transport: "Local bus / shared cab",
        note: "Relaxed half-day nature escape outside city traffic.",
        entryCost: 50,
      },
    ],
    breakfasts: [`Local breakfast & chai near central ${label}`, "Paratha or poha at local stall"],
    lunches: [`Budget veg thali in ${label} market`, "Homestyle meal at local bhojnalaya"],
    dinners: [`Street snacks & light dinner in ${label}`, "Simple dal-roti dinner near stay"],
  };
}

export function generateSmartItinerary(params: {
  destination: string;
  budget: number;
  days: number;
  travelStyle?: string;
  language?: "en" | "hi";
}): TripPlanResult {
  const safeDays = Math.min(14, Math.max(1, Math.floor(params.days || 2)));
  const safeBudget = Math.max(500, Math.round(params.budget || 3000));
  const city = matchCityKnowledge(params.destination);
  const nights = Math.max(0, safeDays - 1);

  // Allocate budget strictly <= safeBudget
  const stayShare = nights > 0 ? 0.36 : 0;
  const foodShare = nights > 0 ? 0.28 : 0.42;
  const transportShare = nights > 0 ? 0.18 : 0.3;
  const ticketShare = nights > 0 ? 0.08 : 0.14;

  const stayBudget = Math.floor((safeBudget * stayShare) / 50) * 50;
  const foodBudget = Math.floor((safeBudget * foodShare) / 50) * 50;
  const localTransportBudget = Math.floor((safeBudget * transportShare) / 50) * 50;
  const ticketBudget = Math.floor((safeBudget * ticketShare) / 20) * 20;

  const estimatedTotalCost =
    stayBudget + foodBudget + localTransportBudget + ticketBudget;
  const buffer = Math.max(0, safeBudget - estimatedTotalCost);
  const remainingBudget = buffer;

  const perDayStay = nights > 0 ? Math.round(stayBudget / nights) : 0;
  const perDayFood = Math.round(foodBudget / safeDays);
  const perDayTransport = Math.round(localTransportBudget / safeDays);
  const perDayTickets = Math.round(ticketBudget / safeDays);

  const bCost = Math.round(perDayFood * 0.22);
  const lCost = Math.round(perDayFood * 0.38);
  const dCost = Math.max(0, perDayFood - bCost - lCost);

  const dayPlans: TripDayPlan[] = [];
  for (let d = 1; d <= safeDays; d++) {
    const spotA = city.spots[(d * 2 - 2) % city.spots.length];
    const spotB = city.spots[(d * 2 - 1) % city.spots.length];
    const spotC = city.spots[(d * 2) % city.spots.length];

    const morningTransport = Math.round(perDayTransport * 0.45);
    const afternoonTransport = Math.round(perDayTransport * 0.35);
    const eveningTransport = Math.max(0, perDayTransport - morningTransport - afternoonTransport);

    const morningTicket = Math.min(spotA.entryCost, Math.round(perDayTickets * 0.55));
    const afternoonTicket = Math.min(spotB.entryCost, Math.max(0, perDayTickets - morningTicket));

    const schedule = [
      {
        timeSlot: "8:30 AM – 11:30 AM",
        activity: spotA.name,
        location: spotA.area,
        transport: `${spotA.transport} (${city.localTransportLabel})`,
        estimatedCost: morningTransport + morningTicket,
        notes: spotA.note,
      },
      {
        timeSlot: "1:00 PM – 4:00 PM",
        activity: spotB.name,
        location: spotB.area,
        transport: `${spotB.transport}`,
        estimatedCost: afternoonTransport + afternoonTicket,
        notes: spotB.note,
      },
      {
        timeSlot: "5:00 PM – 7:30 PM",
        activity: spotC.name,
        location: spotC.area,
        transport: `${spotC.transport}`,
        estimatedCost: eveningTransport,
        notes:
          d < safeDays && nights > 0
            ? `${spotC.note} Overnight stay: ${city.stayLabel} (approx. ₹${perDayStay}/night).`
            : `${spotC.note} Wrap up and depart on schedule.`,
      },
    ];

    const foodSuggestions = [
      {
        meal: params.language === "hi" ? "नाश्ता" : "Breakfast",
        suggestion: city.breakfasts[(d - 1) % city.breakfasts.length],
        estimatedCost: bCost,
      },
      {
        meal: params.language === "hi" ? "दोपहर का खाना" : "Lunch",
        suggestion: city.lunches[(d - 1) % city.lunches.length],
        estimatedCost: lCost,
      },
      {
        meal: params.language === "hi" ? "रात का खाना" : "Dinner",
        suggestion: city.dinners[(d - 1) % city.dinners.length],
        estimatedCost: dCost,
      },
    ];

    const stayThisDay = d < safeDays ? perDayStay : 0;
    const dayEstimatedCost =
      stayThisDay + perDayFood + perDayTransport + morningTicket + afternoonTicket;

    dayPlans.push({
      dayNumber: d,
      title:
        d === 1
          ? params.language === "hi"
            ? `${city.displayName} प्रमुख स्थल दर्शन`
            : `Core Highlights & ${spotA.area}`
          : d === safeDays
          ? params.language === "hi"
            ? `समीपवर्ती भ्रमण व स्थानीय बाजार`
            : `Final Sights & Local Markets`
          : params.language === "hi"
          ? `${spotA.area} और ${spotB.area} भ्रमण`
          : `Exploring ${spotA.area} & ${spotB.area}`,
      dayEstimatedCost,
      schedule,
      foodSuggestions,
    });
  }

  return {
    destination: city.displayName,
    totalDays: safeDays,
    totalBudget: safeBudget,
    estimatedTotalCost,
    remainingBudget,
    currency: "INR",
    summary:
      params.language === "hi"
        ? `₹${safeBudget.toLocaleString("en-IN")} के बजट में ${city.displayName} की ${safeDays}-दिन की व्यावहारिक योजना। सुझाया गया रुकना: ${city.stayLabel}।`
        : `A practical ${safeDays}-day ${params.travelStyle || "budget-friendly"} plan for ${city.displayName} strictly within ₹${safeBudget.toLocaleString("en-IN")}. Suggested stay: ${city.stayLabel}.`,
    budgetBreakdown: {
      stay: stayBudget,
      food: foodBudget,
      localTransport: localTransportBudget,
      entryTicketsAndActivities: ticketBudget,
      buffer,
    },
    transportTips: city.transportTips,
    days: dayPlans,
    confirmationNote:
      params.language === "hi"
        ? "यह योजना हमारे त्वरित स्मार्ट प्लानर से तैयार की गई है। किराया, टिकट और समय स्थानीय रूप से पुष्टि करें।"
        : "Built by Yaar Madadgar Smart Planner (instant fallback when Gemini API key is unconfigured or slow). Confirm live fares, ticket rates, and opening hours locally.",
  };
}
