const mongoose = require("mongoose");

async function connection() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("db connected");
  } catch (error) {
    console.log("db not conected");
  }
}
module.exports = connection;
