const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// Load environment variables
dotenv.config();

// Import routes
const customerRoutes = require("./routes/customerRoutes");
const orderRoutes = require("./routes/orderRoutes");
const bagRoutes = require("./routes/bagRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Debug middleware - Log all incoming requests
app.use((req, res, next) => {
  console.log(
    `\n🔵 [${new Date().toISOString()}] ${req.method} ${req.originalUrl}`
  );
  console.log("Headers:", JSON.stringify(req.headers, null, 2));
  if (req.body && Object.keys(req.body).length > 0) {
    console.log("Body:", JSON.stringify(req.body, null, 2));
  }
  next();
});

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// Serve images from client/public/images
app.use(
  "/images",
  express.static(path.join(__dirname, "client/public/images"))
);

// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// API Routes
console.log("\n🔧 Mounting API routes...");
app.use("/api/customers", customerRoutes);
console.log("✅ Mounted: /api/customers");
app.use("/api/orders", orderRoutes);
console.log("✅ Mounted: /api/orders");
app.use("/api/bags", bagRoutes);
console.log("✅ Mounted: /api/bags");
app.use("/api/invoices", invoiceRoutes);
console.log("✅ Mounted: /api/invoices\n");

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "Server is running!", timestamp: new Date() });
});

// 404 handler - MUST be after all routes
app.use((req, res, next) => {
  console.log("\n❌ [404 NOT FOUND]");
  console.log("Method:", req.method);
  console.log("URL:", req.originalUrl);
  console.log("Registered routes:", [
    "/api/customers",
    "/api/orders",
    "/api/bags",
    "/api/invoices",
  ]);
  res.status(404).json({
    error: "Route not found",
    method: req.method,
    url: req.originalUrl,
    message: `Cannot ${req.method} ${req.originalUrl}`,
  });
});

// Serve static assets in production
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "client/build")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "client/build", "index.html"));
  });
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
