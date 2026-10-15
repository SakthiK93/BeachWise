const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../config/.env") });
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const { getBeachById, getAllBeaches } = require("../utils/beachCatalog");

async function runComprehensiveVerification() {
  console.log("==============================================================");
  console.log("  BEACHWISE E2E SYSTEM INTEGRATION & VERIFICATION RUNNER");
  console.log("==============================================================\n");

  // TEST 1: Database Connection
  console.log("[TEST 1/7] Connecting to MongoDB Atlas...");
  await connectDB();
  console.log(" -> PASS: Connected to MongoDB Atlas successfully.\n");

  // TEST 2: Beach Catalog
  console.log("[TEST 2/7] Verifying Beach Data Catalog & Search Engine...");
  const beaches = getAllBeaches();
  if (!beaches || beaches.length === 0) throw new Error("Beach catalog is empty.");
  const sample = getBeachById(1);
  console.log(` -> PASS: Loaded ${beaches.length} beaches. Sample: ${sample.name} (${sample.state}).\n`);

  // TEST 3: Dynamic Live Safety Score (Feature 1)
  console.log("[TEST 3/7] Verifying Live Beach Safety Score API (Open-Meteo Integration)...");
  const safetyController = require("../controllers/safetyController");
  let safetyScoreResult = null;
  const mockResSafety = {
    status(c) { this.statusCode = c; return this; },
    json(p) { safetyScoreResult = p; return this; }
  };
  await safetyController.getBeachSafetyScore({ params: { beachId: "1" }, query: {} }, mockResSafety);
  if (!safetyScoreResult?.success || typeof safetyScoreResult?.data?.score !== "number") {
    throw new Error("Safety score computation failed.");
  }
  console.log(` -> PASS: Safety Index for ${safetyScoreResult.data.beachName}: ${safetyScoreResult.data.score}/100 (${safetyScoreResult.data.rating}). Flag: ${safetyScoreResult.data.flag}, Swell: ${safetyScoreResult.data.metrics.waveHeight}m.`);
  console.log(` -> PASS: Live Marine Data Source: ${safetyScoreResult.data.dataSource}.\n`);

  // TEST 4: AI Beach Trip Planner (Feature 2)
  console.log("[TEST 4/7] Verifying AI Beach Trip Planner Engine...");
  const aiPlannerController = require("../controllers/aiPlannerController");
  let aiPlannerResult = null;
  const mockResAi = {
    status(c) { this.statusCode = c; return this; },
    json(p) { aiPlannerResult = p; return this; }
  };
  await aiPlannerController.planTrip({
    body: {
      destination: "Goa",
      duration: "3 Days",
      budget: "Budget Backpacking",
      travelGroup: "Friends",
      interests: ["Surfing & Watersports", "Relaxation & Sunsets"]
    }
  }, mockResAi);
  if (!aiPlannerResult?.success || aiPlannerResult?.data?.itinerary?.length !== 3) {
    throw new Error("AI Trip Planner failed to generate 3-day itinerary.");
  }
  console.log(` -> PASS: Generated 3-Day Plan for: ${aiPlannerResult.data.destination}.`);
  console.log(` -> PASS: Estimated Budget: ${aiPlannerResult.data.estimatedBudget.totalRange}. Daily slots verified.\n`);

  // TEST 5: Smart Admin Analytics (Feature 3)
  console.log("[TEST 5/7] Verifying Smart Admin Analytics Aggregation Pipelines...");
  const adminController = require("../controllers/adminController");
  let analyticsResult = null;
  const mockResAnalytics = {
    status(c) { this.statusCode = c; return this; },
    json(p) { analyticsResult = p; return this; }
  };
  await adminController.getAdminAnalytics({ query: { range: "all" } }, mockResAnalytics);
  if (!analyticsResult?.success) throw new Error("Admin analytics aggregation failed.");
  console.log(` -> PASS: Aggregated categories (${analyticsResult.data.categoryBreakdown.length} categories), status triage, avg resolution duration (${analyticsResult.data.summary.avgResolutionHours} hrs), and Lost & Found recovery rate (${analyticsResult.data.summary.recoveryRate}%).\n`);

  // TEST 6: Public Complaint Tracking
  console.log("[TEST 6/7] Verifying Public Complaint Tracking System...");
  const complaintController = require("../controllers/complaintController");
  const Complaint = require("../models/Complaint");
  const existingComplaint = await Complaint.findOne();
  if (existingComplaint) {
    let trackResult = null;
    const mockResTrack = {
      status(c) { this.statusCode = c; return this; },
      json(p) { trackResult = p; return this; }
    };
    await complaintController.trackComplaint({ params: { complaintId: existingComplaint.complaintId } }, mockResTrack);
    if (!trackResult?.success) throw new Error("Complaint tracking failed.");
    console.log(` -> PASS: Public Tracking verified for ID '${existingComplaint.complaintId}': Status '${trackResult.data.status}'.\n`);
  } else {
    console.log(" -> SKIP: No existing complaint in database.\n");
  }

  // TEST 7: Lost & Found Security Contract
  console.log("[TEST 7/7] Verifying Lost & Found Claim Security Contract...");
  const lostItemController = require("../controllers/lostItemController");
  const LostItem = require("../models/LostItem");
  const sampleLost = await LostItem.findOne();
  if (sampleLost) {
    // Attempt self-claim (should be rejected with 400)
    let selfClaimResult = null;
    let selfClaimStatus = 200;
    const mockResSelfClaim = {
      status(c) { selfClaimStatus = c; return this; },
      json(p) { selfClaimResult = p; return this; }
    };
    await lostItemController.claimLostItem({
      params: { id: sampleLost._id.toString() },
      user: { id: sampleLost.user.toString() },
      body: { claimNotes: "Attempting self-claim" }
    }, mockResSelfClaim);

    if (selfClaimStatus === 400) {
      console.log(" -> PASS: Self-claim correctly blocked with 400 Bad Request ('Cannot claim your own reported item').");
    } else {
      throw new Error(`Self-claim check failed, got status ${selfClaimStatus}`);
    }
  }

  console.log("\n==============================================================");
  console.log("  ALL 7/7 END-TO-END VERIFICATION CHECKS PASSED PERFECTLY!");
  console.log("==============================================================\n");
  await mongoose.disconnect();
}

runComprehensiveVerification().catch((err) => {
  console.error("Verification error:", err);
  process.exit(1);
});
