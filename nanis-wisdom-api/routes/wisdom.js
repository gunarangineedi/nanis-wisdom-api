const express = require("express");
const router = express.Router();
const wisdomStore = require("../data/wisdom");
const validateWisdom = require("../middleware/validateWisdom");

// GET /api/wisdom
// Returns all wisdom, optionally filtered by ?category=
router.get("/", (req, res) => {
  const { category } = req.query;

  if (category) {
    if (!wisdomStore.VALID_CATEGORIES.includes(category.toLowerCase())) {
      return res.status(400).json({
        error: "Bad Request",
        message: `Unknown category '${category}'. Valid categories: ${wisdomStore.VALID_CATEGORIES.join(", ")}.`,
      });
    }
    return res.status(200).json(wisdomStore.getByCategory(category));
  }

  res.status(200).json(wisdomStore.getAll());
});

// GET /api/wisdom/random
// Returns one random piece of wisdom, optionally scoped by ?category=
router.get("/random", (req, res) => {
  const { category } = req.query;

  if (category && !wisdomStore.VALID_CATEGORIES.includes(category.toLowerCase())) {
    return res.status(400).json({
      error: "Bad Request",
      message: `Unknown category '${category}'. Valid categories: ${wisdomStore.VALID_CATEGORIES.join(", ")}.`,
    });
  }

  const pick = wisdomStore.getRandom(category);
  if (!pick) {
    return res.status(404).json({
      error: "Not Found",
      message: "No wisdom found for that category yet. Add some!",
    });
  }
  res.status(200).json(pick);
});

// GET /api/wisdom/categories
// Lists all valid categories
router.get("/categories", (req, res) => {
  res.status(200).json({ categories: wisdomStore.VALID_CATEGORIES });
});

// GET /api/wisdom/:id
// Returns one wisdom entry by id
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({
      error: "Bad Request",
      message: "id must be an integer.",
    });
  }

  const entry = wisdomStore.getById(id);
  if (!entry) {
    return res.status(404).json({
      error: "Not Found",
      message: `No wisdom entry with id ${id}.`,
    });
  }
  res.status(200).json(entry);
});

// POST /api/wisdom
// Adds a new piece of wisdom. Body: { category, text, author? }
router.post("/", validateWisdom, (req, res) => {
  const { category, text, author } = req.body;
  const entry = wisdomStore.add({ category, text, author });
  res.status(201).json(entry);
});

// DELETE /api/wisdom/:id
// Removes a wisdom entry by id
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({
      error: "Bad Request",
      message: "id must be an integer.",
    });
  }

  const deleted = wisdomStore.deleteById(id);
  if (!deleted) {
    return res.status(404).json({
      error: "Not Found",
      message: `No wisdom entry with id ${id}.`,
    });
  }
  res.status(204).send();
});

module.exports = router;
