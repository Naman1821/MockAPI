# MockAPI Generator

A full-stack **MERN** tool that lets you define a data **schema** in the UI and instantly get a **live, hosted mock REST API** that returns realistic fake data — useful for frontend prototyping and testing without a real backend.

> Think `json-server` / Mockaroo, but you design the schema in a clean UI and call the generated endpoint over HTTP.

---

## What it does

1. Define a resource (e.g. `users`) with typed fields — `name`, `email`, `number`, `date`, `boolean`, `string`.
2. App saves the schema to MongoDB and gives you a live endpoint:
   ```
   GET /api/mock/<id>
   ```
3. Hitting that endpoint returns an array of realistic fake records generated on the fly (via Faker).

```json
[
  { "fullName": "Aarav Sharma", "email": "aarav@example.com" },
  { "fullName": "Diya Patel",   "email": "diya@example.com" }
]
```

---

## Tech stack

- **Frontend:** React 19 (Vite), Tailwind CSS, Axios
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB (Atlas)
- **Data generation:** `@faker-js/faker`

---

## Architecture

```
client (React + Vite)                 server (Express)
┌──────────────────────┐  HTTP   ┌──────────────────────────┐
│ SchemaBuilder  ───────┼────────▶ POST /api/schemas         │ ── save ──▶ MongoDB
│ SchemaList    ◀───────┼──────── GET  /api/schemas          │
│   • copy endpoint     │         DEL  /api/schemas/:id      │
│   • live preview ─────┼────────▶ GET  /api/mock/:id ───────┼─ faker ─▶ fake JSON
└──────────────────────┘         └──────────────────────────┘
```

| Folder | Files |
|--------|-------|
| `server/` | `server.js`, `db.js`, `models/Schema.js`, `routes/schemas.js`, `routes/mock.js` |
| `client/` | `src/App.jsx`, `src/SchemaBuilder.jsx`, `src/SchemaList.jsx`, `src/api.js` |

---

## Run locally

### 1. Backend

```bash
cd server
npm install
cp .env.example .env     # set MONGO_URI (MongoDB Atlas) and PORT=5001
npm run dev
```

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

Open the Vite URL (e.g. `http://localhost:5173`). The dev server proxies `/api` to the backend on port `5001`.

---

## API

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/schemas` | Create a schema `{ name, fields:[{key,type}], count }` |
| GET | `/api/schemas` | List all schemas |
| GET | `/api/schemas/:id` | Get one schema |
| DELETE | `/api/schemas/:id` | Delete a schema |
| GET | `/api/mock/:id` | **Generate fake data** for a schema (`?count=N`, max 100) |

---

## Notes

- `count` is capped at 100 records per request.
- Field types map to Faker generators; unknown types fall back to a random word.
- In production, set `VITE_API_URL` (client) to the deployed backend URL.
