const mongoose = require("mongoose");

// MongoDB se connect karta hai. Connection string .env (MONGO_URI) se aati hai.
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1); // DB ke bina aage badhne ka matlab nahi.
  }
}

module.exports = connectDB;
