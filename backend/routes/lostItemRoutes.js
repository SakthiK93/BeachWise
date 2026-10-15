const express = require("express");

const {
  createLostItem,
  getLostItems,
  getMyLostItems,
  getLostItemById,
  claimLostItem,
  resolveLostItem,
  deleteLostItem
} = require("../controllers/lostItemController");

const protect = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/", protect, createLostItem);
router.get("/", getLostItems);
router.get("/my", protect, getMyLostItems);
router.get("/:id", getLostItemById);
router.patch("/:id/claim", protect, claimLostItem);
router.patch("/:id/resolve", protect, resolveLostItem);
router.delete("/:id", protect, deleteLostItem);

module.exports = router;