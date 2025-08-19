const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Route imports
const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");

const app = express();

// Enable CORS for all routes, allowing our React app to make requests
app.use(cors());
// Parse incoming JSON requests
app.use(express.json());

app.get("/api", (req, res) => {
  res.json({ message: "Welcome to the ProjectFlow API!" });
});

// use the authenticateion router
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
