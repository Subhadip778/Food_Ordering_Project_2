const bufferModule = require("buffer");
if (!bufferModule.SlowBuffer) {
  bufferModule.SlowBuffer = bufferModule.Buffer;
}

let app;
let connectDatabase;

module.exports = async (req, res) => {
  try {
    if (!app || !connectDatabase) {
      const loadedApp = require("../backend/app");
      const loadedDb = require("../backend/config/database");
      require("../backend/config/cloudinary");
      connectDatabase = loadedDb;
      app = loadedApp;
    }
    await connectDatabase();
    return app(req, res);
  } catch (error) {
    console.error("Serverless handler error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Server initialization failed",
    });
  }
};
