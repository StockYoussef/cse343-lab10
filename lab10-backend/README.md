# CSE343 Lab 10

Express and MongoDB backend, run with Docker, tested with GitHub Actions and deployed on Railway.

**Name:** Youssef Aboughanima
**Live URL:** YOUR RAILWAY URL

## Run

```bash
docker build -t first-time .
docker run -p 5000:5000 first-time
```

This runs the server without a database. To run it with MongoDB:

```bash
docker compose up --build
```

Then open http://localhost:5000/api/health

## Test

```bash
npm install
npm test
```

## Environment variables

| Name | Purpose |
|---|---|
| `PORT` | Port to listen on, 5000 by default |
| `MONGO_URI` | MongoDB connection string |
| `CLIENT_URL` | Frontend address allowed by CORS |

## Routes

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/todos` | List todos |
| POST | `/api/todos` | Create a todo, body `{ "title": "..." }` |
| PATCH | `/api/todos/:id` | Update `title` or `done` |
| DELETE | `/api/todos/:id` | Delete a todo |
