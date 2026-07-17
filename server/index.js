// This is the entry point of the server. Running `node index.js` starts everything.
require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/tasks");
const requireAuth = require("./middleware/auth");

const app = express();

app.use(cors()); // allows the React app (running on a different port) to call this API
app.use(express.json()); // lets Express read JSON request bodies

// Public routes — anyone can hit these, no login required
app.use("/api/auth", authRoutes);

// Protected routes — requireAuth runs first and blocks the request if not logged in
app.use("/api/tasks", requireAuth, taskRoutes);

app.get("/", (req, res) => {
  res.json({ status: "Task Manager API is running" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
