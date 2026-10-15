require("dotenv").config({ path: "./config/.env" });
const mongoose = require("mongoose");

async function normalizeLegacyData() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for legacy normalization.");

    const adminId = new mongoose.Types.ObjectId("6ac228b99326ac95aabb912c");

    const lostItemsRes = await mongoose.connection.db
      .collection("lostitems")
      .updateMany(
        { $or: [{ user: { $exists: false } }, { user: null }] },
        { $set: { user: adminId } }
      );
    console.log(`Normalized lostitems without owner: ${lostItemsRes.modifiedCount}`);

    const complaintsRes = await mongoose.connection.db
      .collection("complaints")
      .updateMany(
        { $or: [{ user: { $exists: false } }, { user: null }] },
        { $set: { user: adminId } }
      );
    console.log(`Normalized complaints without owner: ${complaintsRes.modifiedCount}`);

    console.log("Legacy data normalization completed successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Migration error:", error);
    process.exit(1);
  }
}

normalizeLegacyData();
