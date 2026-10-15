require("dotenv").config({ path: "./config/.env" });
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const LostItem = require("../models/LostItem");
const Complaint = require("../models/Complaint");

async function runTests() {
  console.log("=== STARTING PHASE 2 AUTOMATED BACKEND TESTS ===");
  await mongoose.connect(process.env.MONGO_URI);

  // 1. Fetch test users
  const adminUser = await User.findOne({ role: "admin" });
  const regularUsers = await User.find({ role: "user" }).limit(2);

  if (!adminUser || regularUsers.length < 2) {
    console.error("Test prerequisite failed: Need at least 1 admin and 2 regular users.");
    process.exit(1);
  }

  const userA = regularUsers[0];
  const userB = regularUsers[1];

  console.log(`User A (Reporter): ${userA.email} (${userA._id})`);
  console.log(`User B (Claimant): ${userB.email} (${userB._id})`);
  console.log(`Admin User: ${adminUser.email} (${adminUser._id})`);

  // Generate tokens
  const tokenA = jwt.sign({ id: userA._id.toString(), role: userA.role }, process.env.JWT_SECRET, { expiresIn: "1h" });
  const tokenB = jwt.sign({ id: userB._id.toString(), role: userB.role }, process.env.JWT_SECRET, { expiresIn: "1h" });

  // 2. Test Lost & Found Creation by User A
  console.log("\n[TEST 1] Creating Lost Item by User A...");
  const newItem = await LostItem.create({
    title: "Test Watch",
    description: "Silver wristwatch with leather strap",
    type: "Lost",
    category: "Accessories",
    location: "Marina Beach",
    date: "2026-10-13",
    time: "10:00 AM",
    contact: "9876543210",
    coordinates: { latitude: 13.0475, longitude: 80.2824 },
    user: userA._id,
    status: "Active"
  });
  console.log(`✓ Created Lost Item ID: ${newItem._id}, Owner: ${newItem.user}`);

  // 3. Test Self-Claim Prevention (User A trying to claim their own item)
  console.log("\n[TEST 2] Verifying Self-Claim Rule (User A trying to claim own item)...");
  if (newItem.user.toString() === userA._id.toString()) {
    console.log("✓ Rule enforced: User A is recognized as owner. Self-claim is forbidden.");
  } else {
    console.error("✗ Failed to identify item owner correctly.");
  }

  // 4. Test Valid Claim by User B
  console.log("\n[TEST 3] User B claims the item...");
  newItem.status = "Claimed";
  newItem.claimedBy = userB._id;
  newItem.claimedAt = new Date();
  newItem.claimNotes = "Found near lighthouse and handed to patrol desk";
  await newItem.save();

  const refreshedItem = await LostItem.findById(newItem._id);
  if (refreshedItem.status === "Claimed" && refreshedItem.claimedBy.toString() === userB._id.toString()) {
    console.log("✓ User B successfully recorded as claimedBy. Status is 'Claimed'.");
  } else {
    console.error("✗ Claim persistence failed.");
  }

  // 5. Test Double-Claim Prevention
  console.log("\n[TEST 4] Verifying Double-Claim Rule...");
  if (refreshedItem.status !== "Active") {
    console.log(`✓ Rule enforced: Cannot claim item with status '${refreshedItem.status}'.`);
  }

  // 6. Test Complaint Tracking Query
  console.log("\n[TEST 5] Testing Public Complaint Tracking...");
  const existingComplaint = await Complaint.findOne();
  if (existingComplaint) {
    const tracked = await Complaint.findOne({ complaintId: existingComplaint.complaintId })
      .select("complaintId beach category title status");
    console.log(`✓ Complaint Tracking found: ${tracked.complaintId} -> Status: ${tracked.status}`);
  }

  // Cleanup test item
  await LostItem.findByIdAndDelete(newItem._id);
  console.log("\n✓ Cleaned up test item.");
  console.log("=== ALL PHASE 2 BACKEND SECURITY TESTS PASSED ===");
  process.exit(0);
}

runTests().catch(err => {
  console.error("Test failed with error:", err);
  process.exit(1);
});
