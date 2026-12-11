# Simple MERN Task Manager

MongoDB + Express + React (Vite) + Node.

## Setup

Requires Node 18+ and MongoDB running locally (or a MongoDB Atlas URI).

### 1. Server
```bash
cd server
npm install
cp .env.example .env     # edit MONGO_URI if needed
npm run dev
```
Runs on http://localhost:5000

### 2. Client (new terminal)
```bash
cd client
npm install
npm run dev
```
Open http://localhost:5173

## API

| Method | Route            | Purpose        |
|--------|------------------|----------------|
| GET    | /api/tasks       | List tasks     |
| POST   | /api/tasks       | Add a task     |
| PUT    | /api/tasks/:id   | Update a task  |
| DELETE | /api/tasks/:id   | Delete a task  |
