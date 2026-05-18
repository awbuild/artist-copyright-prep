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

const app = express();

// Connect to database
connectDB().then(() => sequelize.sync());

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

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

app.use("/api/projects", projectRoutes);
app.use("/api/artworks", artworkRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


