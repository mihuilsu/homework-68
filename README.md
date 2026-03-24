<div align="center">

# homework-68

### Express · MongoDB · Docker Compose

[![Node.js](https://img.shields.io/badge/Node.js-LTS-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express&logoColor=white)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-7-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white)](https://docs.docker.com/compose)
[![Mongoose](https://img.shields.io/badge/Mongoose-8-880000?style=flat-square&logo=mongoose&logoColor=white)](https://mongoosejs.com)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

A containerised REST API built with **Express** and **MongoDB**, orchestrated via **Docker Compose**.  
Includes a Notes CRUD resource, live health-check endpoint, and a polished status dashboard.

![Status Dashboard preview](https://img.shields.io/badge/UI-Status_Dashboard-6ee7b7?style=flat-square)

</div>

---

## ✨ Features

- **Express 4** with ESM modules, clean MVC architecture
- **MongoDB 7** via Mongoose with validation, text-search index, and retry logic
- **Docker Compose** — single command to run the full stack
- **Volume sync** — edit source files locally, changes reflect instantly without rebuilding
- **Health-check** — Compose waits for MongoDB to be ready before starting the app
- **Status dashboard** — live `/` UI showing server & database metrics
- **Helmet · CORS · Morgan** — security and logging out of the box

---

## 🗂 Project Structure

```
homework-68/
├── src/
│   ├── config/
│   │   └── database.js        # Mongoose connection with retry & backoff
│   ├── controllers/
│   │   └── notesController.js # CRUD logic for the Notes resource
│   ├── middleware/
│   │   ├── asyncHandler.js    # Async error forwarding wrapper
│   │   ├── errorHandler.js    # Global error middleware
│   │   └── notFound.js        # 404 catch-all
│   ├── models/
│   │   └── Note.js            # Mongoose schema & model
│   ├── routes/
│   │   ├── notes.js           # /api/notes routes
│   │   └── status.js          # /api/status health-check route
│   ├── app.js                 # Express app setup
│   └── server.js              # HTTP server entry point
├── public/
│   └── index.html             # Status dashboard (vanilla JS)
├── .dockerignore
├── .env.example
├── .gitignore
├── docker-compose.yml
├── Dockerfile
└── package.json
```

---

## 🚀 Quick Start

### Prerequisites

| Tool | Version |
|------|---------|
| [Docker Desktop](https://www.docker.com/products/docker-desktop) | 24+ |
| [Docker Compose](https://docs.docker.com/compose/install/) | 2.20+ |

> No local Node.js installation required — everything runs inside containers.

---

### 1 — Clone the repository

```bash
git clone https://github.com/mihuilsu/homework-68.git
cd homework-68
```

### 2 — Start the containers

```bash
docker-compose up --build
```

Docker Compose will:
1. **Build** the Express image from `Dockerfile`
2. **Pull** the official `mongo:7` image
3. **Start** MongoDB and wait until its health-check passes
4. **Start** the Express app once the database is ready

### 3 — Open the app

| URL | Description |
|-----|-------------|
| `http://localhost:3000` | Status dashboard |
| `http://localhost:3000/api/status` | JSON health-check |
| `http://localhost:3000/api/notes` | Notes REST API |

---

## 🐳 Docker Details

### Dockerfile

```dockerfile
FROM node:lts-alpine        # Official LTS image, Alpine for small size
WORKDIR /app                # Working directory inside the container
COPY package*.json ./       # Copy manifests first (layer cache)
RUN npm install --omit=dev  # Install production dependencies
COPY . .                    # Copy application source
EXPOSE 3000                 # Document the listening port
CMD ["node", "src/server.js"]
```

### docker-compose.yml overview

```yaml
services:
  app:                             # Express application
    build: .
    ports: ["3000:3000"]
    environment:
      MONGODB_URI: mongodb://mongo:27017/homework68
    volumes:
      - ./src:/app/src             # Live-reload: edits sync instantly
      - ./public:/app/public
    depends_on:
      mongo:
        condition: service_healthy # Waits for DB health-check to pass

  mongo:                           # MongoDB 7
    image: mongo:7
    volumes:
      - mongo_data:/data/db        # Persist data across restarts
    healthcheck:
      test: mongosh --eval "db.adminCommand('ping').ok"
```

---

## 📡 API Reference

### Health Check

```
GET /api/status
```

Returns server uptime, Node version, memory usage, and MongoDB connection state.

---

### Notes Resource

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/notes` | List all notes (supports `?search=`, `?tag=`, `?pinned=`) |
| `POST` | `/api/notes` | Create a note |
| `GET` | `/api/notes/:id` | Get note by ID |
| `PUT` | `/api/notes/:id` | Update a note |
| `DELETE` | `/api/notes/:id` | Delete a note |

#### Example — Create a note

```bash
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Docker is great","content":"Containers simplify deployment","tags":["devops"]}'
```

#### Example — List all notes

```bash
curl http://localhost:3000/api/notes
```

#### Note schema

```json
{
  "_id": "...",
  "title": "string (required, max 120)",
  "content": "string (required)",
  "tags": ["array", "of", "strings"],
  "pinned": false,
  "createdAt": "ISO 8601",
  "updatedAt": "ISO 8601"
}
```

---

## 🔄 Live Code Sync (Volumes)

The `docker-compose.yml` mounts local source directories into the running container:

```yaml
volumes:
  - ./src:/app/src
  - ./public:/app/public
```

Edit any file in `src/` or `public/` on your host machine — the container sees the change instantly. In **development mode** the app uses Node's built-in `--watch` flag so the server restarts automatically on file changes.

```bash
# Override the start command to enable watch mode
docker-compose run --rm app node --watch src/server.js
```

---

## 🛑 Useful Commands

```bash
# Start in detached mode
docker-compose up -d --build

# View logs
docker-compose logs -f app

# Stop and remove containers
docker-compose down

# Stop and remove containers + volumes (wipes DB data)
docker-compose down -v

# Rebuild the app image after dependency changes
docker-compose build app
```

---

## 🔧 Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `NODE_ENV` | `development` | Runtime environment |
| `PORT` | `3000` | HTTP server port |
| `MONGODB_URI` | `mongodb://mongo:27017/homework68` | MongoDB connection string |

Copy `.env.example` to `.env` when running locally without Docker:

```bash
cp .env.example .env
npm install
npm run dev
```

---

## 👤 Author

**mihuilsu** · [github.com/mihuilsu](https://github.com/mihuilsu)

---

<div align="center">

Made as part of the **Hillel IT** Fullstack Development course · homework-68

</div>
