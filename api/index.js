const app = require("../backend/app");
const connectDatabase = require("../backend/config/database");
require("../backend/config/cloudinary");

module.exports = async (req, res) => {
  try {
    await connectDatabase();
    return app(req, res);
  } catch (error) {
    console.error("Serverless handler error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Database connection failed",
    });
  }
};
