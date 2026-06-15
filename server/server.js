require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

// Middleware
app.use(cors());            // frontend (alag port) se requests allow
app.use(express.json());    // JSON body parse

// Database connect
connectDB();

// Routes
app.use("/api/schemas", require("./routes/schemas")); // schema CRUD
app.use("/api/mock", require("./routes/mock"));        // live fake-data endpoints

// Health check
app.get("/", (_req, res) => {
  res.json({ message: "MockAPI server running" });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
