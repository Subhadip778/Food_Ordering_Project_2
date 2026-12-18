const serverless = require("serverless-http");
const path = require("path");

// Load environment and configure services
require("dotenv").config({ path: path.join(__dirname, "../backend/config/config.env") });

const connectDatabase = require("../backend/config/database");
const cloudinary = require("cloudinary");

// connect to DB and configure cloudinary
connectDatabase();
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// import the express app
const app = require("../backend/app");

module.exports = serverless(app);
