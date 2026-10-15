const express = require("express");

const {
  createComplaint,
  getComplaints,
  getMyComplaints,
  getComplaintById,
  trackComplaint,
  updateComplaintStatus
} = require("../controllers/complaintController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();

/* PUBLIC */
router.get("/track/:complaintId", trackComplaint);

/* USER (AUTHENTICATED) */
router.post("/", protect, createComplaint);
router.get("/my", protect, getMyComplaints);
router.get("/:id", protect, getComplaintById);

/* ADMIN ONLY */
router.get("/", protect, admin, getComplaints);
router.patch("/:id/status", protect, admin, updateComplaintStatus);

module.exports = router;