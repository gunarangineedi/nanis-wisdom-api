# Nani's Wisdom API

**DecodeLabs Industrial Training Kit — Full Stack Development, Project 2: Backend API Development**

## Description

Nani's Wisdom API is a REST API that dispenses grandma-style advice and proverbs for life's problems — health, money, love, career, or just general chaos. Instead of a generic to-do list or user CRUD demo, this project reimagines the same backend fundamentals (endpoints, request handling, validation) as a playful "ask Nani for advice" service.

Send it a category, get back witty wisdom. Or contribute your own proverb and let future users benefit from it.

**What it demonstrates (per Project 2 requirements):**
- RESTful API endpoints using GET and POST (plus DELETE)
- Handling of user input and structured JSON responses
- Server-side data validation before anything touches the data layer
- Meaningful HTTP status codes (200, 201, 204, 400, 404, 500)
- Centralized error handling and a friendly 404 for unknown routes

## Tech Stack

- Node.js
- Express.js
- In-memory data store (no database yet — that's a later milestone)

## Project Structure

```
nanis-wisdom-api/
├── server.js              # App entry point, middleware, error handling
├── routes/
│   └── wisdom.js           # All /api/wisdom endpoints
├── middleware/
│   └── validateWisdom.js   # Input validation for POST requests
├── data/
│   └── wisdom.js            # In-memory data + helper functions
├── package.json
└── README.md
```

## How to Run

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the server**
   ```bash
   npm start
   ```
   or, for auto-restart on file changes:
   ```bash
   npm run dev
   ```

3. The API will be running at:
   ```
   http://localhost:3000
   ```

## API Endpoints

| Method | Endpoint                    | Description                                  |
|--------|------------------------------|-----------------------------------------------|
| GET    | `/`                          | API welcome message + endpoint list           |
| GET    | `/api/wisdom`                | List all wisdom (optional `?category=`)       |
| GET    | `/api/wisdom/random`         | Get one random entry (optional `?category=`)  |
| GET    | `/api/wisdom/categories`     | List valid categories                         |
| GET    | `/api/wisdom/:id`            | Get one entry by id                           |
| POST   | `/api/wisdom`                | Add new wisdom                                |
| DELETE | `/api/wisdom/:id`            | Remove an entry by id                         |

Valid categories: `health`, `money`, `love`, `career`, `general`

### Example: get random career advice
```bash
curl "http://localhost:3000/api/wisdom/random?category=career"
```

### Example: add new wisdom
```bash
curl -X POST http://localhost:3000/api/wisdom \
  -H "Content-Type: application/json" \
  -d '{"category":"general","text":"A watched kettle never boils, but an ignored one whistles at the worst time.","author":"Nani"}'
```

Validation rules for POST:
- `category` is required and must be one of the valid categories
- `text` is required, and must be between 10–300 characters
- `author` is optional (defaults to "Anonymous Nani")

## Notes

Data resets whenever the server restarts, since it's stored in memory rather than a database — that's intentional for this stage of the training track.
