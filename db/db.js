const mongoose = require("mongoose");

exports.connect = async () => {
  const mongoUri =
    process.env.MONGO_URI || "mongodb://127.0.0.1:27017/final_backend";
  await mongoose.connect(mongoUri);
};