const mongoose = require("mongoose");

let connectionPromise = null;

const connectDatabase = async () => {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!process.env.DB_LOCAL_URI) {
    throw new Error("DB_LOCAL_URI environment variable is not set");
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.DB_LOCAL_URI, {
        serverSelectionTimeoutMS: 8000,
      })
      .then((con) => {
        console.log(
          `MongoDB Database connected with HOST:${con.connection.host}`
        );
        return con;
      })
      .catch((err) => {
        connectionPromise = null;
        throw err;
      });
  }

  await connectionPromise;
};
module.exports = connectDatabase;
