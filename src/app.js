// src/app.js
const express = require("express");
const cors = require("cors");
const routes = require("./routes"); // main route aggregator
const { errorHandler } = require("./middlewares/errorHandler");
const publicRoutes = require("./routes/public");

const app = express();

// Middleware
app.use(cors()); // allow cross-origin requests
app.use(express.json()); // parse JSON requests
app.use(express.urlencoded({ extended: true })); // parse URL-encoded requests

// Routes

app.use('/api/v1', routes);

app.use("/api/public", publicRoutes);

module.exports = app;

