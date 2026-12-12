
# TASKManger – MERN Task Manager

A full-stack task management application built using the MERN stack.

##  Technologies

- **MongoDB** – Database
- **Express.js** – Backend framework
- **React (Vite)** – Frontend
- **Node.js** – Runtime environment

## Features

- View all tasks
- Add new tasks
- Update existing tasks
- Delete tasks
- REST API integration

##  Live Demo

[Open TASKManger](https://taskmanger-1-gbm6.onrender.com)

##  Installation and Setup

**Requirements:** Node.js 18+ and MongoDB.

### 1. Clone the repository

```bash
git clone https://github.com/safiadow1-boop/TASKManger.git
cd TASKManger
```

### 2. Start the backend

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

Configure your `MONGO_URI` in the `.env` file.

Backend runs at `http://localhost:5000`.

### 3. Start the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## 📡 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Add a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Developer

**Safi Abdikadir**

[GitHub Profile](https://github.com/safiadow1-boop)
