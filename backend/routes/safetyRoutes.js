const express = require("express");
const {
  getBeachSafetyScore,
  getSafetyOverview
} = require("../controllers/safetyController");

const router = express.Router();

// GET /api/safety/overview
router.get("/overview", getSafetyOverview);

// GET /api/safety/score/:beachId
router.get("/score/:beachId", getBeachSafetyScore);

// GET /api/safety/score?lat=...&lon=...
router.get("/score", getBeachSafetyScore);

module.exports = router;
