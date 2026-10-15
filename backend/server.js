const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "config/.env") });

const connectDB = require("./config/db");
const lostItemRoutes = require("./routes/lostItemRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const eventRoutes = require("./routes/eventRoutes");
const safetyRoutes = require("./routes/safetyRoutes");
const aiPlannerRoutes = require("./routes/aiPlannerRoutes");

const app = express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));


app.use("/api/events", eventRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/lost-items", lostItemRoutes);
app.use("/api/safety", safetyRoutes);
app.use("/api/ai", aiPlannerRoutes);
app.get("/", (req, res) => {
    res.json({
        message: "BeachWise Backend is Running!"
    });
});


const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`BeachWise Backend running on port ${PORT}`);
    });
});