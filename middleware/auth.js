const jwt = require("jsonwebtoken");

const auth = async (req, res, next) => {
  try {
    console.log("\n🔐 [AUTH MIDDLEWARE] Starting authentication...");
    console.log("Authorization Header:", req.header("Authorization"));

    const token = req.header("Authorization")?.replace("Bearer ", "");

    if (!token) {
      console.log("❌ [AUTH] No token provided");
      return res
        .status(401)
        .json({ message: "No authentication token, access denied" });
    }

    console.log("🔑 [AUTH] Token extracted:", token.substring(0, 20) + "...");

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ [AUTH] Token decoded successfully:", decoded);

    req.customerId = decoded.id;
    console.log("✅ [AUTH] Customer ID set:", req.customerId);
    console.log(
      "✅ [AUTH] Authentication successful - proceeding to route handler\n"
    );

    next();
  } catch (error) {
    console.log("❌ [AUTH] Token verification failed:", error.message);
    res.status(401).json({ message: "Token is invalid or expired" });
  }
};

module.exports = auth;
