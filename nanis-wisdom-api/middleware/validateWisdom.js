const { VALID_CATEGORIES } = require("../data/wisdom");

// Validates the body of a POST /api/wisdom request.
// "Never trust the client" — every field is checked before it touches
// the data layer.
function validateWisdom(req, res, next) {
  const { category, text } = req.body;

  if (!category || typeof category !== "string") {
    return res.status(400).json({
      error: "Bad Request",
      message: "'category' is required and must be a string.",
    });
  }

  if (!VALID_CATEGORIES.includes(category.toLowerCase())) {
    return res.status(400).json({
      error: "Bad Request",
      message: `'category' must be one of: ${VALID_CATEGORIES.join(", ")}.`,
    });
  }

  if (!text || typeof text !== "string") {
    return res.status(400).json({
      error: "Bad Request",
      message: "'text' is required and must be a string.",
    });
  }

  if (text.trim().length < 10) {
    return res.status(400).json({
      error: "Bad Request",
      message: "'text' must be at least 10 characters. Give Nani something to work with.",
    });
  }

  if (text.trim().length > 300) {
    return res.status(400).json({
      error: "Bad Request",
      message: "'text' must be under 300 characters. Nani speaks in proverbs, not paragraphs.",
    });
  }

  next();
}

module.exports = validateWisdom;
