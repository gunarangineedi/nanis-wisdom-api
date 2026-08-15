// In-memory "database" of wisdom entries.
// Project 2 keeps state in memory on purpose — persistence with a real
// database is the focus of a later milestone.

let wisdom = [
  {
    id: 1,
    category: "health",
    text: "Eat when the sun is up, not when the moon is watching. Your stomach isn't an owl.",
    author: "Nani",
  },
  {
    id: 2,
    category: "money",
    text: "A rupee saved is a rupee that won't make you cry later. Spend like your future self is judging you — because she is.",
    author: "Nani",
  },
  {
    id: 3,
    category: "love",
    text: "Never trust someone who doesn't finish their food in front of your mother. Character is revealed at the dinner table.",
    author: "Nani",
  },
  {
    id: 4,
    category: "career",
    text: "Work like the boss is watching, rest like the boss doesn't exist. Balance, beta, balance.",
    author: "Nani",
  },
  {
    id: 5,
    category: "general",
    text: "Every problem looks smaller after chai and a nap. Try that before you try anything drastic.",
    author: "Nani",
  },
];

let nextId = wisdom.length + 1;

const VALID_CATEGORIES = ["health", "money", "love", "career", "general"];

function getAll() {
  return wisdom;
}

function getByCategory(category) {
  return wisdom.filter(
    (w) => w.category.toLowerCase() === category.toLowerCase()
  );
}

function getRandom(category) {
  const pool = category ? getByCategory(category) : wisdom;
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

function getById(id) {
  return wisdom.find((w) => w.id === id);
}

function add({ category, text, author }) {
  const entry = {
    id: nextId++,
    category: category.toLowerCase(),
    text,
    author: author && author.trim() ? author.trim() : "Anonymous Nani",
  };
  wisdom.push(entry);
  return entry;
}

function deleteById(id) {
  const index = wisdom.findIndex((w) => w.id === id);
  if (index === -1) return false;
  wisdom.splice(index, 1);
  return true;
}

module.exports = {
  getAll,
  getByCategory,
  getRandom,
  getById,
  add,
  deleteById,
  VALID_CATEGORIES,
};
