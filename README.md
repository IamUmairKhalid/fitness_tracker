# 💪 Fitness Tracker Application

A full-stack fitness tracking application built with **Next.js** (frontend) and **NestJS** (backend), using **PostgreSQL** database with **TypeORM**.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Database Setup](#database-setup)

---

## ✨ Features

- ✅ Add workout entries (exercise name, duration, calories)
- ✅ View workout history
- ✅ Delete workout entries
- ✅ View statistics (total workouts, total duration, total calories)
- ✅ Real-time data updates
- ✅ Modern, responsive UI with dark mode support
- ✅ RESTful API architecture
- ✅ PostgreSQL database integration
- ✅ TypeScript throughout

---

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling

### Backend
- **NestJS 11** - Node.js framework
- **TypeORM** - ORM for PostgreSQL
- **PostgreSQL** - Database
- **TypeScript** - Type safety
- **Class Validator** - DTO validation

---

## 📁 Project Structure

```
lab15/
│
├── backend/                    # NestJS Backend
│   ├── src/
│   │   ├── config/            # Configuration files
│   │   │   └── database.config.ts
│   │   │
│   │   ├── workouts/          # Workouts Module
│   │   │   ├── dto/           # Data Transfer Objects
│   │   │   │   ├── create-workout.dto.ts
│   │   │   │   └── update-workout.dto.ts
│   │   │   ├── entities/      # TypeORM Entities
│   │   │   │   └── workout.entity.ts
│   │   │   ├── workouts.controller.ts
│   │   │   ├── workouts.service.ts
│   │   │   └── workouts.module.ts
│   │   │
│   │   ├── app.module.ts      # Root module
│   │   └── main.ts            # Entry point
│   │
│   ├── .env                   # Environment variables (create this)
│   └── package.json
│
├── frontend/                  # Next.js Frontend
│   ├── app/                   # App directory
│   │   ├── page.tsx          # Main page
│   │   ├── layout.tsx        # Root layout
│   │   └── globals.css       # Global styles
│   │
│   ├── components/           # React Components
│   │   ├── WorkoutForm.tsx   # Form to add workouts
│   │   ├── WorkoutList.tsx   # Display workouts
│   │   └── StatsCard.tsx     # Statistics display
│   │
│   ├── lib/                  # Utility functions
│   │   └── api.ts           # API service layer
│   │
│   └── package.json
│
├── POSTGRESQL_SETUP_GUIDE.md  # Database setup instructions
└── README.md                   # This file
```

---

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **PostgreSQL** (v12 or higher) - [Download](https://www.postgresql.org/download/)

---

## 🚀 Installation

### 1. Clone or Navigate to Project Directory

```bash
cd lab15
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## ⚙️ Configuration

### 1. Setup PostgreSQL Database

Follow the detailed instructions in **[POSTGRESQL_SETUP_GUIDE.md](./POSTGRESQL_SETUP_GUIDE.md)**

Quick summary:
- Install PostgreSQL
- Create database named `fitness_tracker`
- Note down your PostgreSQL username and password

### 2. Configure Backend Environment

Create a `.env` file in the `backend` folder:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password_here
DB_NAME=fitness_tracker
PORT=3001
```

**Important**: Replace `your_password_here` with your actual PostgreSQL password.

---

## 🏃 Running the Application

### Start Backend

```bash
cd backend
npm run start:dev
```

The backend will run on **http://localhost:3001**

You should see:
- ✅ `🚀 Backend is running on: http://localhost:3001`
- ✅ Database connection logs
- ✅ TypeORM will auto-create the `workouts` table

### Start Frontend

Open a **new terminal** window:

```bash
cd frontend
npm run dev
```

The frontend will run on **http://localhost:3000**

### Access the Application

Open your browser and navigate to:
- **Frontend**: [http://localhost:3000](http://localhost:3000)
- **Backend API**: [http://localhost:3001/workouts](http://localhost:3001/workouts)

---

## 🔌 API Endpoints

### Base URL: `http://localhost:3001`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/workouts` | Get all workouts |
| GET | `/workouts/stats` | Get workout statistics |
| GET | `/workouts/:id` | Get single workout by ID |
| POST | `/workouts` | Create new workout |
| PATCH | `/workouts/:id` | Update workout |
| DELETE | `/workouts/:id` | Delete workout |

### Example API Request

**Create Workout (POST /workouts)**
```json
{
  "exerciseName": "Running",
  "duration": 30,
  "calories": 300
}
```

**Response**
```json
{
  "id": 1,
  "exerciseName": "Running",
  "duration": 30,
  "calories": 300,
  "date": "2026-01-01T12:00:00.000Z"
}
```

---

## 🗄️ Database Setup

See **[POSTGRESQL_SETUP_GUIDE.md](./POSTGRESQL_SETUP_GUIDE.md)** for detailed instructions on:
- Installing PostgreSQL on Windows/macOS/Linux
- Creating the database
- Troubleshooting common issues
- Useful PostgreSQL commands

---

## 🎯 How It Works

### Frontend to Backend Connection

1. **Frontend** (`frontend/lib/api.ts`): API service layer with functions to communicate with backend
2. **Backend** (`backend/src/workouts/workouts.controller.ts`): REST API endpoints
3. **Service Layer** (`backend/src/workouts/workouts.service.ts`): Business logic
4. **Database** (PostgreSQL): Data storage via TypeORM

### Data Flow

```
User Action → Frontend Component → API Service (api.ts) 
    → HTTP Request → Backend Controller → Service 
    → TypeORM Repository → PostgreSQL Database
```

---

## 🧪 Testing the API

### Using curl

```bash
# Get all workouts
curl http://localhost:3001/workouts

# Create a workout
curl -X POST http://localhost:3001/workouts \
  -H "Content-Type: application/json" \
  -d '{"exerciseName":"Push-ups","duration":15,"calories":100}'

# Get statistics
curl http://localhost:3001/workouts/stats
```

### Using Postman or Insomnia

Import the base URL `http://localhost:3001` and test all endpoints.

---

## 🎨 Frontend Features

### Components

1. **WorkoutForm** (`components/WorkoutForm.tsx`)
   - Form to add new workouts
   - Input validation
   - Error handling

2. **WorkoutList** (`components/WorkoutList.tsx`)
   - Display all workouts
   - Delete functionality
   - Formatted date/time

3. **StatsCard** (`components/StatsCard.tsx`)
   - Display total workouts
   - Total duration
   - Total calories burned

---

## 🔧 Development Scripts

### Backend
```bash
npm run start:dev    # Start in development mode
npm run build        # Build for production
npm run start:prod   # Start production server
```

### Frontend
```bash
npm run dev         # Start development server
npm run build       # Build for production
npm run start       # Start production server
```

---

## 🐛 Common Issues & Solutions

### Backend won't start
- ✅ Check if PostgreSQL is running
- ✅ Verify `.env` file exists with correct credentials
- ✅ Ensure database `fitness_tracker` exists

### Frontend can't connect to backend
- ✅ Verify backend is running on port 3001
- ✅ Check CORS is enabled in `backend/src/main.ts`
- ✅ Check API_BASE_URL in `frontend/lib/api.ts`

### Database connection errors
- ✅ See [POSTGRESQL_SETUP_GUIDE.md](./POSTGRESQL_SETUP_GUIDE.md) troubleshooting section

---

## 📚 Learning Objectives

This project demonstrates:
- ✅ **Full-stack development** with TypeScript
- ✅ **Frontend-Backend integration** via REST API
- ✅ **Database integration** using ORM (TypeORM)
- ✅ **Modular architecture** (separation of concerns)
- ✅ **CRUD operations** (Create, Read, Update, Delete)
- ✅ **Modern React patterns** (hooks, client components)
- ✅ **Backend API design** (RESTful principles)
- ✅ **Data validation** (DTOs, class-validator)

---

## 📄 License

This project is for educational purposes.

---

## 👨‍💻 Author

Created for educational demonstration of full-stack development with Next.js, NestJS, and PostgreSQL.

---

## 🙏 Acknowledgments

- NestJS Documentation
- Next.js Documentation
- TypeORM Documentation
- PostgreSQL Documentation


