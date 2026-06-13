const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads",express.static("uploads"));
app.use(express.static(path.join(__dirname, "..", "frontend")));

app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api/tickets",require("./routes/ticketRoutes"));
app.use("/api/notifications",require("./routes/notificationRoutes"));

module.exports = app;
