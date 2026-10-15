const { getAllBeaches, getBeachesByRegion, findBeachByName } = require("../utils/beachCatalog");

// Curated region knowledge base for authentic Indian coastal itineraries
const REGION_HIGHLIGHTS = {
  goa: {
    name: "Goa Coastline",
    state: "Goa",
    topBeaches: ["Arossim Beach", "Baga Beach", "Calangute Beach", "Palolem Beach", "Anjuna Beach"],
    food: "Goan Fish Curry, Prawn Balchão, Bebinca & Coconut Water",
    heritage: "Aguada Fort, Chapora Fort & Old Goa Churches"
  },
  kerala: {
    name: "Kerala Malabar & God's Own Coast",
    state: "Kerala",
    topBeaches: ["Kovalam Beach", "Varkala Beach", "Cherai Beach", "Marari Beach", "Perumpally"],
    food: "Karimeen Pollichathu, Malabar Parotta, Appam & Stew",
    heritage: "Varkala Cliff, Bekal Fort & Backwater Canals"
  },
  tamilnadu: {
    name: "Tamil Nadu Coromandel Coast",
    state: "Tamil Nadu",
    topBeaches: ["Marina Beach", "Elliot's Beach", "Mahabalipuram Beach", "Dhanushkodi", "Kovalam Blue Flag"],
    food: "Filter Coffee, Chettinad Crab Curry, Fish Fry & Podi Idli",
    heritage: "Shore Temple Mahabalipuram, Vivekananda Rock Memorial & Pamban Bridge"
  },
  karnataka: {
    name: "Karnataka Karavali Coast",
    state: "Karnataka",
    topBeaches: ["Om Beach Gokarna", "Kudle Beach", "Malpe Beach", "Panambur Beach", "Kaup Beach"],
    food: "Mangalorean Ghee Roast, Kori Rotti & Neer Dosa",
    heritage: "Kaup Lighthouse, St. Mary's Basalt Island & Mirjan Fort"
  },
  maharashtra: {
    name: "Maharashtra Konkan Coast",
    state: "Maharashtra",
    topBeaches: ["Alibaug Beach", "Kashid Beach", "Tarkarli Beach", "Juhu Beach", "Ganpatipule Beach"],
    food: "Malvani Fish Thali, Solkadhi, Vada Pav & Modak",
    heritage: "Sindhudurg Sea Fort, Murud-Janjira & Kolaba Fort"
  },
  pondicherry: {
    name: "Puducherry French Riviera",
    state: "Puducherry",
    topBeaches: ["Promenade Beach", "Paradise Beach", "Auroville Beach", "Serenity Beach"],
    food: "French Croissants, Seafood Crepes & South Indian Fusion",
    heritage: "French Quarter (White Town), Sri Aurobindo Ashram & Light House"
  },
  andaman: {
    name: "Andaman & Nicobar Islands",
    state: "Andaman & Nicobar Islands",
    topBeaches: ["Radhanagar Beach", "Elephant Beach", "Kalapathar Beach", "Bharatpur Beach"],
    food: "Fresh Lobster, Coconut Prawn Curry & Tropical Fruits",
    heritage: "Cellular Jail, Ross Island & Coral Reef Snorkeling"
  },
  odisha: {
    name: "Odisha Bay Coast",
    state: "Odisha",
    topBeaches: ["Puri Golden Beach", "Chandrabhaga Beach", "Gopalpur Beach"],
    food: "Dalma, Poda Pitha, Chhena Poda & Fresh Prawns",
    heritage: "Konark Sun Temple & Jagannath Temple Promenade"
  }
};

function resolveRegionData(destination) {
  if (!destination) return REGION_HIGHLIGHTS.goa;
  const query = destination.toLowerCase().replace(/[^a-z]/g, "");

  for (const [key, val] of Object.entries(REGION_HIGHLIGHTS)) {
    if (query.includes(key) || val.name.toLowerCase().includes(query) || val.state.toLowerCase().includes(query)) {
      return val;
    }
  }

  // Check if destination matches a beach in catalog
  const match = findBeachByName(destination);
  if (match) {
    const state = (match.state || "").toLowerCase();
    for (const [key, val] of Object.entries(REGION_HIGHLIGHTS)) {
      if (state.includes(key)) return val;
    }
    return {
      name: `${match.name} & Surrounding Coastline`,
      state: match.state || "India",
      topBeaches: [match.name],
      food: "Local Coastal Cuisine & Fresh Catch of the Day",
      heritage: "Historic Lighthouses & Coastal Fishing Villages"
    };
  }

  return REGION_HIGHLIGHTS.goa;
}

// Generate the customized intelligent day-by-day plan
function generateIntelligentItinerary({
  destination,
  daysCount,
  budgetTier,
  travelGroup,
  interests,
  season
}) {
  const region = resolveRegionData(destination);
  const catalogBeaches = getBeachesByRegion(region.state);
  const selectedBeachNames = [
    ...region.topBeaches,
    ...catalogBeaches.map((b) => b.name)
  ].slice(0, 10);

  // Budget factor calculation
  let budgetMultiplier = 1;
  let budgetLabel = "Comfort / Moderate";
  let accPerDay = 2500;
  let foodPerDay = 1200;
  let transitPerDay = 600;
  let activityPerDay = 800;

  if (budgetTier.toLowerCase().includes("budget")) {
    budgetMultiplier = 0.55;
    budgetLabel = "Budget Backpacking";
    accPerDay = 1000;
    foodPerDay = 600;
    transitPerDay = 350;
    activityPerDay = 400;
  } else if (budgetTier.toLowerCase().includes("luxury")) {
    budgetMultiplier = 2.4;
    budgetLabel = "Luxury Coastal Retreat";
    accPerDay = 6500;
    foodPerDay = 3000;
    transitPerDay = 1800;
    activityPerDay = 2500;
  }

  const days = [];

  for (let i = 1; i <= daysCount; i++) {
    const mainBeach = selectedBeachNames[(i - 1) % selectedBeachNames.length] || "Scenic Shoreline";
    const sunsetBeach = selectedBeachNames[(i + 1) % selectedBeachNames.length] || "Sunset Bay";

    let morningActivity = "Sunrise Coastal Walk & Light Surfing / Swimming";
    let afternoonActivity = `Authentic Local Dining & Cultural Exploration (${region.heritage})`;
    let sunsetActivity = `Golden Hour Sunset Photography & Shorefront Promenade (${sunsetBeach})`;
    let eveningActivity = "Beachside Shack Dinner, Live Coastal Music & Stargazing";

    if (interests.some((int) => int.toLowerCase().includes("surfing") || int.toLowerCase().includes("water"))) {
      morningActivity = `Watersports Session: Paddleboarding / Surfing Lesson at ${mainBeach}`;
    } else if (interests.some((int) => int.toLowerCase().includes("heritage") || int.toLowerCase().includes("photo"))) {
      morningActivity = `Architectural & Coastal Photo Walk around ${region.heritage}`;
    }

    if (travelGroup.toLowerCase().includes("family")) {
      eveningActivity = "Family Promenade Stroll, Beachside Treat Stalls & Safe Shallow Lagoon Play";
    } else if (travelGroup.toLowerCase().includes("solo")) {
      eveningActivity = "Beach Cafe Journaling, Community Hostel Meetup & Coastal Stargazing";
    }

    days.push({
      day: i,
      title: `Day ${i}: Coastal Discovery at ${mainBeach}`,
      highlightBeach: mainBeach,
      slots: [
        {
          period: "Morning",
          time: "07:30 AM – 11:30 AM",
          title: morningActivity,
          location: mainBeach,
          estimatedCost: Math.round(activityPerDay * 0.6),
          safetyNote: "Peak UV index starts at 11 AM. Apply SPF 50+ sunscreen, wear polarized sunglasses, and bathe only within designated lifeguard flags.",
          tip: "Arrive before 8:30 AM to catch calm morning swell and tranquil shores before crowds gather."
        },
        {
          period: "Afternoon",
          time: "12:30 PM – 03:30 PM",
          title: afternoonActivity,
          location: `Coastal Dining Zone (${region.name})`,
          estimatedCost: Math.round(foodPerDay * 0.45),
          safetyNote: "Avoid direct afternoon sun. Rest in shaded beach pavilions, stay hydrated with tender coconut water.",
          tip: `Must-try specialty: ${region.food}. Ask for fresh catch cooked in authentic coastal spices.`
        },
        {
          period: "Sunset",
          time: "04:30 PM – 06:45 PM",
          title: sunsetActivity,
          location: sunsetBeach,
          estimatedCost: Math.round(activityPerDay * 0.4),
          safetyNote: "Lifeguards signal sunset flags at 6:30 PM. Exit the open surf before daylight diminishes.",
          tip: "Golden hour light is optimum between 5:15 PM and 6:15 PM for coastal portrait photography."
        },
        {
          period: "Evening",
          time: "07:30 PM – 10:00 PM",
          title: eveningActivity,
          location: `${mainBeach} Promenade / Hub`,
          estimatedCost: Math.round(foodPerDay * 0.55),
          safetyNote: "Remain on lit beach boardwalks. Never swim after dark due to invisible drop-offs and rip tides.",
          tip: "Experience the sea breeze accompanied by acoustic seaside cafe ambiance."
        }
      ],
      dayBudget: Math.round(accPerDay + foodPerDay + transitPerDay + activityPerDay)
    });
  }

  const totalMin = Math.round((accPerDay + foodPerDay + transitPerDay + activityPerDay) * daysCount * 0.9);
  const totalMax = Math.round((accPerDay + foodPerDay + transitPerDay + activityPerDay) * daysCount * 1.15);

  return {
    destination: region.name,
    state: region.state,
    duration: `${daysCount} Day${daysCount > 1 ? "s" : ""}`,
    budgetTier: budgetLabel,
    travelGroup,
    selectedInterests: interests,
    seasonAdvisory: season || "Pleasant Coastal Conditions",
    itinerary: days,
    estimatedBudget: {
      currency: "INR (₹)",
      totalRange: `₹${totalMin.toLocaleString("en-IN")} – ₹${totalMax.toLocaleString("en-IN")}`,
      perPersonPerDay: `₹${Math.round(totalMin / daysCount).toLocaleString("en-IN")}`,
      breakdown: {
        accommodation: `₹${(accPerDay * daysCount).toLocaleString("en-IN")}`,
        foodAndDining: `₹${(foodPerDay * daysCount).toLocaleString("en-IN")}`,
        localTransit: `₹${(transitPerDay * daysCount).toLocaleString("en-IN")}`,
        activitiesAndWaterSports: `₹${(activityPerDay * daysCount).toLocaleString("en-IN")}`
      }
    },
    packingChecklist: [
      "Reef-Safe Sunscreen (SPF 50+ / PA++++)",
      "Quick-dry microfiber beach towel",
      "Polarized UV400 sunglasses & wide-brim hat",
      "Waterproof phone dry bag / pouch",
      "Anti-slip coastal flip-flops & water shoes",
      "Electrolyte drink powder & reusable bottle",
      "Compact waterproof dry bag for valuables",
      "Personal first-aid kit with antiseptic wipes & waterproof bandages"
    ],
    safetyProtocol: {
      emergencyHotlines: [
        { service: "Indian Coast Guard Emergency", number: "1554" },
        { service: "National Emergency Helpline", number: "112" },
        { service: "Police Coastal Patrol", number: "100" },
        { service: "Ambulance / Medical Response", number: "108" }
      ],
      lifeguardFlagCode: [
        { flag: "🟢 Green Flag", meaning: "Safe: Calm waters, designated swimming area under active surveillance." },
        { flag: "🟡 Yellow Flag", meaning: "Caution: Moderate surf or currents; weak swimmers advised against deep water." },
        { flag: "🔴 Red Flag", meaning: "Danger: Strict prohibition. Strong undertow or rough swells present." }
      ],
      ripCurrentAdvice: "If caught in a strong seaward current: Never fight it head-on. Remain calm, float on your back, and swim parallel to the shore until out of the rip."
    }
  };
}

// POST /api/ai/plan-trip
const planTrip = async (req, res) => {
  try {
    const {
      destination = "Goa",
      duration = "2 Days",
      budget = "Moderate / Comfort",
      travelGroup = "Friends",
      interests = ["Relaxation & Sunsets", "Seafood & Dining"],
      season = "Winter Peak Season"
    } = req.body;

    // Normalize duration count
    let daysCount = 2;
    if (typeof duration === "number") {
      daysCount = Math.max(1, Math.min(7, duration));
    } else {
      const match = String(duration).match(/\d+/);
      if (match) daysCount = Math.max(1, Math.min(7, parseInt(match[0], 10)));
    }

    const normalizedInterests = Array.isArray(interests) && interests.length > 0
      ? interests
      : ["Coastal Sightseeing", "Relaxation & Sunsets"];

    const plan = generateIntelligentItinerary({
      destination,
      daysCount,
      budgetTier: budget,
      travelGroup,
      interests: normalizedInterests,
      season
    });

    return res.status(200).json({
      success: true,
      message: "AI Coastal Itinerary generated successfully",
      data: plan
    });
  } catch (error) {
    console.error("Error in AI Trip Planner:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to generate AI trip itinerary",
      error: error.message
    });
  }
};

module.exports = {
  planTrip
};
