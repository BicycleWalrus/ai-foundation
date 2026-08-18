const express = require("express");
const path = require("path");
const healthRoutes = require("./routes/health");
const eventsRoutes = require("./routes/events");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));
app.use(healthRoutes);
app.use(eventsRoutes);

module.exports = app;
