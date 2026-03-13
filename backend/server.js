require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

// Middlewares globaux
app.use(helmet());
app.use(cookieParser());
app.use(express.json());

// Rate limiter global : 100 req / IP / 15 min
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { success: false, message: "Trop de requêtes, réessayez plus tard" }
}));

// CORS
const allowedOrigins = [process.env.FRONTEND_URL || "http://localhost:5173"];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// Rate limiter strict pour login/register (5 req / 15 min)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { success: false, message: "Trop de tentatives, réessayez dans 15 minutes" }
});

// Routes API
app.use("/api/users", authLimiter, require("./routes/userRoutes"));
app.use("/api/events", require("./routes/eventRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));
app.use("/api/reservations", require("./routes/reservationRoutes"));

app.get("/", (req, res) => {
  res.json({ message: "API is running" });
});

// 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route non trouvée" });
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});