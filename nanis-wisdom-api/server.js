const express = require("express");
const wisdomRoutes = require("./routes/wisdom");

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON request bodies
app.use(express.json());

// Root route — quick sanity check that the API is alive
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Nani's Wisdom API is running. Ask her something.",
    endpoints: {
      "GET /api/wisdom": "List all wisdom (optional ?category=)",
      "GET /api/wisdom/random": "Get one random piece of wisdom (optional ?category=)",
      "GET /api/wisdom/categories": "List valid categories",
      "GET /api/wisdom/:id": "Get one entry by id",
      "POST /api/wisdom": "Add new wisdom { category, text, author? }",
      "DELETE /api/wisdom/:id": "Remove an entry by id",
    },
  });
});

app.use("/api/wisdom", wisdomRoutes);

// 404 handler for unmatched routes
app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: `Route ${req.method} ${req.originalUrl} does not exist.`,
  });
});

// Centralized error handler (catches anything thrown/passed to next())
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Internal Server Error",
    message: "Something went wrong on Nani's end. Try again.",
  });
});

app.listen(PORT, () => {
  console.log(`Nani's Wisdom API listening on http://localhost:${PORT}`);
});
