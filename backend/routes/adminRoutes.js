const express = require("express");

const {
  getAdminStats,
  getAdminAnalytics,
  getAllComplaints,
  getAllLostItems
} = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();

router.get("/stats", protect, admin, getAdminStats);
router.get("/analytics", protect, admin, getAdminAnalytics);
router.get("/complaints", protect, admin, getAllComplaints);
router.get("/lost-items", protect, admin, getAllLostItems);

module.exports = router;