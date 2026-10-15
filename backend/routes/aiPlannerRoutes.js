const express = require("express");
const { planTrip } = require("../controllers/aiPlannerController");

const router = express.Router();

// POST /api/ai/plan-trip
router.post("/plan-trip", planTrip);

module.exports = router;
