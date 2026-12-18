const serverless = require("serverless-http");
const app = require("../backend/app");
const connectDatabase = require("../backend/config/database");
require("../backend/config/cloudinary");

const handler = serverless(app);

module.exports = async (req, res) => {
  await connectDatabase();
  return handler(req, res);
};
