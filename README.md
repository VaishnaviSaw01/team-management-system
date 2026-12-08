# Team Project Management System

A production-style Team Project Management System built using the MERN Stack and modern DevOps practices.

This project allows users to:
- Register/Login
- Create and manage projects
- Create, update, and delete tasks
- Track task status
- Manage workflows through a dashboard

---

# Tech Stack

## Frontend
- React.js
- CSS

## Backend
- Node.js
- Express.js

## Database
- MongoDB Atlas

## DevOps Tools
- Docker
- Docker Compose
- Kubernetes (Minikube)
- GitHub Actions

## Deployment
- Render (Backend)
- Vercel (Frontend)

---

# Project Structure

```bash
team-management-system/
│
├── backend/
├── frontend/
├── k8s/
├── .github/workflows/
├── docker-compose.yml
└── README.md
```

---

# Features

## Authentication
- User Registration
- User Login
- Password hashing using bcrypt

## Project Management
- Create Projects
- View Projects

## Task Management
- Create Tasks
- Update Task Status
- Delete Tasks
- Assign Tasks to Projects

## Dashboard
- Modern responsive UI
- Project-wise task organization
- Task status tracking

---

# Backend Setup

## Navigate to backend

```bash
cd backend
```

## Install dependencies

```bash
npm install
```

## Create `.env`

```env
MONGO_URI=YOUR_MONGODB_URI
PORT=5000
```

## Run backend

```bash
npm run dev
```

---

# Frontend Setup

## Navigate to frontend

```bash
cd frontend
```

## Install dependencies

```bash
npm install
```

## Start frontend

```bash
npm start
```

Frontend runs on:

```bash
http://localhost:3000
```

---

# MongoDB Atlas Setup

1. Create free MongoDB Atlas cluster
2. Create database user
3. Allow network access
4. Copy connection string
5. Add URI in `.env`

Example:

```env
MONGO_URI=mongodb+srv://<user>:<password>@<cluster-host>/teamdb
```

---

# Docker Setup

## Backend Docker Build

```bash
docker build -t taskmanager-backend ./backend
```

## Frontend Docker Build

```bash
docker build -t taskmanager-frontend ./frontend
```

---

# Docker Compose

## Run full application

```bash
docker compose up --build
```

This starts:
- Frontend container
- Backend container

---

# Kubernetes Setup

## Start Minikube

```bash
minikube start
```

## Apply Kubernetes files

```bash
kubectl apply -f k8s/
```

## Check pods

```bash
kubectl get pods
```

## Check services

```bash
kubectl get services
```

## Port forward frontend

```bash
kubectl port-forward service/frontend-service 3000:3000
```

---

# Kubernetes Files

The `k8s/` folder contains:

- backend-deployment.yaml
- backend-service.yaml
- frontend-deployment.yaml
- frontend-service.yaml

---

# CI/CD Pipeline

GitHub Actions workflow automatically:
- Builds Docker images
- Pushes Docker images
- Triggers deployment pipeline

Workflow file:

```bash
.github/workflows/deploy.yml
```

---

# Backend Deployment (Render)

Backend deployed using Render.

## Steps
1. Create Web Service
2. Connect GitHub repository
3. Set Root Directory = backend
4. Add Environment Variables
5. Deploy

---

# Frontend Deployment (Vercel)

Frontend deployed using Vercel.

## Steps
1. Import GitHub repository
2. Set Root Directory = frontend
3. Deploy React application

---

# API Endpoints

## Authentication

### Register

```http
POST /api/auth/register
```

### Login

```http
POST /api/auth/login
```

---

## Projects

### Create Project

```http
POST /api/projects
```

### Get Projects

```http
GET /api/projects
```

---

## Tasks

### Create Task

```http
POST /api/tasks
```

### Get Tasks

```http
GET /api/tasks
```

### Update Task

```http
PUT /api/tasks/:id
```

### Delete Task

```http
DELETE /api/tasks/:id
```

---

# Screenshots

## Dashboard
(Add Screenshot)

## Docker Containers
(Add Screenshot)

## Kubernetes Pods
(Add Screenshot)

## Deployment
(Add Screenshot)

---

# Future Improvements

- Role-based access control
- JWT protected routes
- File uploads
- Dark mode
- Team collaboration
- Notifications
- Analytics dashboard

---

# Author

## Vaishnavi Saw

MERN Stack & DevOps Capstone Project
