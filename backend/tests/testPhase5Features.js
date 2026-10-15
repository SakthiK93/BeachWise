const { getBeachById, getAllBeaches } = require("../utils/beachCatalog");

async function testBackendFeatures() {
  console.log("=== TESTING PHASE 5 BACKEND INTEGRATIONS ===");

  // 1. Test Beach Catalog
  const beaches = getAllBeaches();
  console.log(`[1] Beach Catalog: Loaded ${beaches.length} beaches.`);
  if (beaches.length === 0) throw new Error("Beach catalog empty");

  const sampleBeach = getBeachById(1);
  console.log(`    Sample beach: ${sampleBeach.name} (${sampleBeach.state}) at [${sampleBeach.coordinates.latitude}, ${sampleBeach.coordinates.longitude}]`);

  // 2. Test Safety Controller calculation
  const safetyController = require("../controllers/safetyController");
  const mockReq = { params: { beachId: "1" }, query: {} };
  let safetyResult = null;
  const mockRes = {
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      safetyResult = payload;
      return this;
    }
  };

  console.log("[2] Testing GET /api/safety/score/1...");
  await safetyController.getBeachSafetyScore(mockReq, mockRes);
  console.log(`    Safety Score: ${safetyResult?.data?.score} / 100 (${safetyResult?.data?.rating})`);
  console.log(`    Flag: ${safetyResult?.data?.flag}, Wave: ${safetyResult?.data?.metrics?.waveHeight}m, Wind: ${safetyResult?.data?.metrics?.windSpeed}km/h`);
  console.log(`    Data Source: ${safetyResult?.data?.dataSource}`);
  if (!safetyResult?.success || typeof safetyResult?.data?.score !== "number") {
    throw new Error("Safety score test failed");
  }

  // 3. Test AI Planner Controller
  const aiPlannerController = require("../controllers/aiPlannerController");
  const mockAiReq = {
    body: {
      destination: "Goa",
      duration: "2 Days",
      budget: "Budget Backpacking",
      travelGroup: "Friends",
      interests: ["Surfing & Watersports", "Relaxation & Sunsets"]
    }
  };
  let aiResult = null;
  const mockAiRes = {
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      aiResult = payload;
      return this;
    }
  };

  console.log("[3] Testing POST /api/ai/plan-trip...");
  await aiPlannerController.planTrip(mockAiReq, mockAiRes);
  console.log(`    Plan generated for: ${aiResult?.data?.destination} (${aiResult?.data?.duration})`);
  console.log(`    Days planned: ${aiResult?.data?.itinerary?.length}`);
  console.log(`    Estimated Budget: ${aiResult?.data?.estimatedBudget?.totalRange}`);
  if (!aiResult?.success || aiResult?.data?.itinerary?.length !== 2) {
    throw new Error("AI trip planner test failed");
  }

  console.log("=== ALL PHASE 5 BACKEND TESTS PASSED SUCCESSFULLY! ===");
}

testBackendFeatures().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});
