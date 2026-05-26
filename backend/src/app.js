const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const errorHandler = require("./middlewares/error.middleware");
const authRoutes = require("./routes/auth.routes");
const applicationRoutes = require("./routes/applications.routes");
const logRoutes = require("./routes/logs.routes");
const { sendError } = require("./utils/response.util");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/api/users", authRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/applications/:name/logs", logRoutes);

app.get("/api/health", (req, res) => {
  res.status(200).json({ success: true, message: "LogFlow API is running." });
});

app.use((req, res) => {
  sendError(res, 404, `Route '${req.originalUrl}' not found.`);
});

app.use(errorHandler);

module.exports = app;
