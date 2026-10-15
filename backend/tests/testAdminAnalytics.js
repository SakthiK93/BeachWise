const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../config/.env") });
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const adminController = require("../controllers/adminController");

async function testAnalytics() {
  console.log("=== TESTING ADMIN ANALYTICS AGGREGATIONS ===");
  await connectDB();

  const mockReq = { query: { range: "all" } };
  let analyticsResult = null;
  const mockRes = {
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      analyticsResult = payload;
      return this;
    }
  };

  await adminController.getAdminAnalytics(mockReq, mockRes);
  console.log("Analytics summary:", analyticsResult?.data?.summary);
  console.log("Categories breakdown:", analyticsResult?.data?.categoryBreakdown);
  console.log("Status distribution:", analyticsResult?.data?.statusDistribution);
  console.log("Lost & found funnel:", analyticsResult?.data?.lostFoundFunnel);

  let statsResult = null;
  const mockStatsRes = {
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      statsResult = payload;
      return this;
    }
  };
  await adminController.getAdminStats(mockReq, mockStatsRes);
  console.log("Admin stats:", statsResult?.data);

  if (!analyticsResult?.success || !statsResult?.success) {
    throw new Error("Admin analytics test failed");
  }

  console.log("=== ADMIN ANALYTICS TEST PASSED! ===");
  await mongoose.disconnect();
}

testAnalytics().catch((err) => {
  console.error("Test error:", err);
  process.exit(1);
});
