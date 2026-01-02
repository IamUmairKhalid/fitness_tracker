# 🏗️ Application Architecture

## Overview

This fitness tracking application follows a **three-tier architecture** with clear separation of concerns.

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        USER BROWSER                         │
│                     http://localhost:3000                   │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           │ HTTP Requests
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                    FRONTEND (Next.js)                       │
│                    Port: 3000                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────────┐      ┌──────────────────┐           │
│  │   app/page.tsx   │──────│   Components/    │           │
│  │   (Main Page)    │      │  - WorkoutForm   │           │
│  └────────┬─────────┘      │  - WorkoutList   │           │
│           │                │  - StatsCard     │           │
│           │                └──────────────────┘           │
│           │                                                │
│           │                                                │
│  ┌────────▼──────────────────────────────────┐            │
│  │        lib/api.ts (API Service)           │            │
│  │  - getAllWorkouts()                       │            │
│  │  - createWorkout()                        │            │
│  │  - deleteWorkout()                        │            │
│  │  - getWorkoutStats()                      │            │
│  └───────────────────────────────────────────┘            │
│                                                            │
└────────────────────────┬───────────────────────────────────┘
                         │
                         │ REST API (HTTP/JSON)
                         │ http://localhost:3001
                         │
┌────────────────────────▼───────────────────────────────────┐
│                   BACKEND (NestJS)                         │
│                   Port: 3001                               │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────────────────────────────────────────────────┐ │
│  │              app.module.ts (Root Module)             │ │
│  │  - TypeORM Configuration                             │ │
│  │  - CORS Configuration                                │ │
│  │  - Global Validation Pipes                           │ │
│  └──────────────────────┬───────────────────────────────┘ │
│                         │                                  │
│  ┌──────────────────────▼───────────────────────────────┐ │
│  │           WORKOUTS MODULE                            │ │
│  │                                                      │ │
│  │  ┌─────────────────────────────────────────┐        │ │
│  │  │  workouts.controller.ts                 │        │ │
│  │  │  - GET    /workouts                     │        │ │
│  │  │  - GET    /workouts/stats               │        │ │
│  │  │  - GET    /workouts/:id                 │        │ │
│  │  │  - POST   /workouts                     │        │ │
│  │  │  - PATCH  /workouts/:id                 │        │ │
│  │  │  - DELETE /workouts/:id                 │        │ │
│  │  └──────────────────┬──────────────────────┘        │ │
│  │                     │                                │ │
│  │  ┌──────────────────▼──────────────────────┐        │ │
│  │  │     workouts.service.ts                 │        │ │
│  │  │  - Business Logic Layer                 │        │ │
│  │  │  - create(), findAll(), findOne()       │        │ │
│  │  │  - update(), remove(), getStats()       │        │ │
│  │  └──────────────────┬──────────────────────┘        │ │
│  │                     │                                │ │
│  │  ┌──────────────────▼──────────────────────┐        │ │
│  │  │     TypeORM Repository                  │        │ │
│  │  │  - Database Operations                  │        │ │
│  │  └─────────────────────────────────────────┘        │ │
│  │                                                      │ │
│  │  ┌──────────────────────────────────────┐           │ │
│  │  │     DTOs (Data Transfer Objects)     │           │ │
│  │  │  - create-workout.dto.ts             │           │ │
│  │  │  - update-workout.dto.ts             │           │ │
│  │  │  (Validation using class-validator)  │           │ │
│  │  └──────────────────────────────────────┘           │ │
│  │                                                      │ │
│  │  ┌──────────────────────────────────────┐           │ │
│  │  │     Entity                           │           │ │
│  │  │  - workout.entity.ts                 │           │ │
│  │  │  (Database schema definition)        │           │ │
│  │  └──────────────────────────────────────┘           │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
└────────────────────────┬───────────────────────────────────┘
                         │
                         │ SQL Queries (via TypeORM)
                         │
┌────────────────────────▼───────────────────────────────────┐
│                   DATABASE (PostgreSQL)                    │
│                   Port: 5432                               │
├────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────────────────────────────────────────────────┐ │
│  │  Database: fitness_tracker                           │ │
│  │                                                      │ │
│  │  Table: workouts                                     │ │
│  │  ┌────────────────────────────────────┐             │ │
│  │  │ id          | INTEGER (PK, AUTO)   │             │ │
│  │  │ exerciseName| VARCHAR              │             │ │
│  │  │ duration    | INTEGER              │             │ │
│  │  │ calories    | INTEGER              │             │ │
│  │  │ date        | TIMESTAMP            │             │ │
│  │  └────────────────────────────────────┘             │ │
│  └──────────────────────────────────────────────────────┘ │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

---

## Data Flow

### Creating a Workout (Example)

```
1. User fills form in browser
   ↓
2. WorkoutForm.tsx captures data
   ↓
3. Calls createWorkout() from lib/api.ts
   ↓
4. HTTP POST request to http://localhost:3001/workouts
   ↓
5. workouts.controller.ts receives request
   ↓
6. Validates data using CreateWorkoutDto
   ↓
7. Calls workouts.service.ts create() method
   ↓
8. TypeORM Repository saves to PostgreSQL
   ↓
9. Database returns saved workout with ID
   ↓
10. Service returns workout object
   ↓
11. Controller sends JSON response
   ↓
12. Frontend receives data
   ↓
13. UI updates to show new workout
```

---

## Component Breakdown

### Frontend Components

```
frontend/
│
├── app/
│   ├── page.tsx              → Main page (orchestrates everything)
│   ├── layout.tsx            → Root layout
│   └── globals.css           → Global styles
│
├── components/
│   ├── WorkoutForm.tsx       → Form to add workouts
│   │                           - Handles form state
│   │                           - Validates input
│   │                           - Calls API
│   │
│   ├── WorkoutList.tsx       → Displays workout history
│   │                           - Maps through workouts
│   │                           - Format dates
│   │                           - Delete functionality
│   │
│   └── StatsCard.tsx         → Shows statistics
│                               - Total workouts
│                               - Total duration
│                               - Total calories
│
└── lib/
    └── api.ts                → API Service Layer
                                - Centralizes all API calls
                                - Error handling
                                - Type definitions
```

### Backend Modules

```
backend/
│
├── src/
│   ├── config/
│   │   └── database.config.ts    → Database connection settings
│   │
│   ├── workouts/
│   │   ├── dto/
│   │   │   ├── create-workout.dto.ts  → Validation for creating
│   │   │   └── update-workout.dto.ts  → Validation for updating
│   │   │
│   │   ├── entities/
│   │   │   └── workout.entity.ts      → Database schema
│   │   │
│   │   ├── workouts.controller.ts     → HTTP endpoints
│   │   ├── workouts.service.ts        → Business logic
│   │   └── workouts.module.ts         → Module definition
│   │
│   ├── app.module.ts         → Root module (imports everything)
│   └── main.ts               → Entry point (CORS, validation)
```

---

## Key Design Patterns

### 1. **Modular Architecture**
- Each feature is in its own module (workouts/)
- Easy to add new features (e.g., users/, exercises/)

### 2. **Separation of Concerns**
- **Controller**: Handles HTTP requests/responses
- **Service**: Contains business logic
- **Repository**: Handles database operations
- **Entity**: Defines database schema
- **DTO**: Validates and transforms data

### 3. **API Service Layer (Frontend)**
- All backend communication in one place
- Easy to update API endpoints
- Type safety with TypeScript interfaces

### 4. **Component-Based UI**
- Reusable React components
- Single responsibility principle
- Easy to test and maintain

---

## Technologies Integration

```
┌─────────────────────────────────────────────────────┐
│  Next.js (React Framework)                          │
│  - Server-side rendering                            │
│  - Client components for interactivity              │
│  - App Router                                       │
└──────────────────┬──────────────────────────────────┘
                   │
                   │ REST API (JSON)
                   │
┌──────────────────▼──────────────────────────────────┐
│  NestJS (Node.js Framework)                         │
│  - Dependency Injection                             │
│  - Decorators for routes                            │
│  - Middleware (CORS, Validation)                    │
└──────────────────┬──────────────────────────────────┘
                   │
                   │ TypeORM (ORM)
                   │
┌──────────────────▼──────────────────────────────────┐
│  PostgreSQL (Relational Database)                   │
│  - ACID compliance                                  │
│  - Relational data storage                          │
└─────────────────────────────────────────────────────┘
```

---

## API Request/Response Example

### POST /workouts

**Request:**
```http
POST http://localhost:3001/workouts
Content-Type: application/json

{
  "exerciseName": "Push-ups",
  "duration": 15,
  "calories": 100
}
```

**Flow:**
1. Controller receives request
2. ValidationPipe validates against CreateWorkoutDto
3. Service.create() is called
4. TypeORM creates entity instance
5. Repository.save() inserts into database
6. Database returns saved record with ID and timestamp
7. Response sent back

**Response:**
```json
{
  "id": 1,
  "exerciseName": "Push-ups",
  "duration": 15,
  "calories": 100,
  "date": "2026-01-01T12:00:00.000Z"
}
```

---

## Security Features

1. **CORS**: Restricted to localhost:3000 (frontend)
2. **Validation**: All input validated using DTOs
3. **Type Safety**: TypeScript prevents type errors
4. **Environment Variables**: Sensitive data in .env
5. **SQL Injection Prevention**: TypeORM parameterizes queries

---

## Scalability Considerations

### Easy to Add:
- ✅ New workout fields (just update entity & DTO)
- ✅ User authentication (add users module)
- ✅ Exercise categories (add categories module)
- ✅ Workout routines (add routines module)

### Performance:
- TypeORM query optimization
- Database indexing on frequently queried fields
- Frontend caching with React state
- Pagination for large datasets (future)

---

## Development Workflow

```
1. Define database schema (Entity)
   ↓
2. Create DTOs for validation
   ↓
3. Implement service with business logic
   ↓
4. Create controller endpoints
   ↓
5. Register in module
   ↓
6. Create frontend API service
   ↓
7. Build React components
   ↓
8. Test integration
```

---

## Summary

This architecture provides:
- ✅ **Clear separation** between frontend and backend
- ✅ **Type safety** throughout the stack
- ✅ **Modular structure** for easy maintenance
- ✅ **Scalable design** for future features
- ✅ **Best practices** for both Next.js and NestJS
- ✅ **Database integration** with ORM
- ✅ **API-first approach** for flexibility

Perfect for demonstrating full-stack development skills! 🚀


