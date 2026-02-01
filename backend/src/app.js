require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { connectDB } = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", require("./routes"));

// Connect Database
connectDB();

app.get("/", (req, res) => {
    res.send("Diamond Bidding API Running");
});

// Export the app and let the server entrypoint start the HTTP listener
module.exports = app;