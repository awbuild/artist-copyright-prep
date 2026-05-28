require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { connectDB, sequelize } = require("./config/db");
const Item = require("./models/Item");
const User = require("./models/User");
const authRoutes = require("./routes/auth");
const auth = require("./middleware/auth");
const Project = require("./models/Project");
const projectRoutes = require("./routes/projects");
const Artwork = require("./models/Artwork");
const artworkRoutes = require("./routes/artworks");
const rateLimit = require("express-rate-limit");
const profileRoutes = require("./routes/profile");

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: "Too many requests, please try again later" },
});

const app = express();

// Connect to database
connectDB().then(() => sequelize.sync());

// Middleware
app.use(helmet());
app.use(cors({
    origin:
      "https://final-project-artist-copyright-prep-task-9rri.onrender.com",
    credentials: true,
  }));
app.use(express.json());
app.use("/api/projects", projectRoutes);
app.use("/api/artworks", artworkRoutes);
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/profile", profileRoutes);

//Test route
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend is working!" });
});

app.get("/api/items", async (req, res) => {
  try {
    const items = await Item.findAll();
    res.json(items);
  } catch (error) {
    console.error("Error fetching items:", error);
    res.status(500).json({ message: "Error fetching items" });
  }
});

app.get("/api/protected", auth, (req, res) => {
  res.json({ message: "You are authorized", userId: req.user.id });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


