const express = require("express");
const dotenv = require("dotenv");
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./db/db");

// load env variables
dotenv.config();

// create express app
const app = express();
const PORT = process.env.PORT || 5000;

// connect to MongoDB
connectDB();

// middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// sample route
app.get("/", (req, res) => {
  res.send("Server running... ✅");
});

// start server
app.listen(PORT, () => console.log(`🚀 Server started on port http://localhost:${PORT}`));
