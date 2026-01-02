# 📁 Complete Folder Structure

This document explains the complete folder structure of the Fitness Tracker application.

---

## 🌳 Full Directory Tree

```
lab15/                                    # Project Root
│
├── 📄 README.md                          # Main documentation
├── 📄 QUICK_START.md                     # Quick setup guide
├── 📄 POSTGRESQL_SETUP_GUIDE.md          # Database setup instructions
├── 📄 SETUP_COMMANDS.md                  # Copy-paste commands
├── 📄 ARCHITECTURE.md                    # Architecture explanation
├── 📄 FOLDER_STRUCTURE.md                # This file
│
├── 📁 backend/                           # NestJS Backend
│   │
│   ├── 📁 src/                          # Source code
│   │   │
│   │   ├── 📁 config/                   # Configuration files
│   │   │   └── database.config.ts       # PostgreSQL connection config
│   │   │
│   │   ├── 📁 workouts/                 # Workouts Module (Main Feature)
│   │   │   │
│   │   │   ├── 📁 dto/                  # Data Transfer Objects
│   │   │   │   ├── create-workout.dto.ts # Validation for creating workout
│   │   │   │   └── update-workout.dto.ts # Validation for updating workout
│   │   │   │
│   │   │   ├── 📁 entities/             # Database Entities
│   │   │   │   └── workout.entity.ts    # Workout table schema
│   │   │   │
│   │   │   ├── workouts.controller.ts   # HTTP endpoints (REST API)
│   │   │   ├── workouts.service.ts      # Business logic
│   │   │   └── workouts.module.ts       # Module definition
│   │   │
│   │   ├── app.controller.ts            # Root controller
│   │   ├── app.service.ts               # Root service
│   │   ├── app.module.ts                # Root module (imports all modules)
│   │   └── main.ts                      # Application entry point
│   │
│   ├── 📁 test/                         # E2E tests
│   │   ├── app.e2e-spec.ts
│   │   └── jest-e2e.json
│   │
│   ├── .env                             # Environment variables (CREATE THIS)
│   ├── env-template.txt                 # Template for .env file
│   ├── package.json                     # Dependencies and scripts
│   ├── tsconfig.json                    # TypeScript configuration
│   ├── nest-cli.json                    # NestJS CLI configuration
│   └── README.md                        # Backend-specific docs
│
└── 📁 frontend/                         # Next.js Frontend
    │
    ├── 📁 app/                          # Next.js App Directory
    │   ├── page.tsx                     # Main page (home)
    │   ├── layout.tsx                   # Root layout
    │   ├── globals.css                  # Global styles
    │   └── favicon.ico                  # Favicon
    │
    ├── 📁 components/                   # Reusable React Components
    │   ├── WorkoutForm.tsx              # Form to add workouts
    │   ├── WorkoutList.tsx              # Display workout history
    │   └── StatsCard.tsx                # Display statistics
    │
    ├── 📁 lib/                          # Utility functions & services
    │   └── api.ts                       # API service layer (backend communication)
    │
    ├── 📁 public/                       # Static assets
    │   ├── next.svg
    │   ├── vercel.svg
    │   └── (other SVG files)
    │
    ├── package.json                     # Dependencies and scripts
    ├── tsconfig.json                    # TypeScript configuration
    ├── next.config.ts                   # Next.js configuration
    ├── postcss.config.mjs               # PostCSS configuration
    ├── eslint.config.mjs                # ESLint configuration
    └── README.md                        # Frontend-specific docs
```

---

## 📂 Backend Structure Explained

### `/backend/src/config/`
**Purpose**: Configuration files for the application

- `database.config.ts` - PostgreSQL connection settings
  - Database host, port, username, password
  - Entity file locations
  - Synchronization settings

### `/backend/src/workouts/` (Feature Module)
**Purpose**: Complete feature module for workout tracking

#### `/dto/` (Data Transfer Objects)
- `create-workout.dto.ts` - Validates data when creating a workout
  - Uses `class-validator` decorators
  - Ensures required fields are present
  - Validates data types and constraints

- `update-workout.dto.ts` - Validates data when updating a workout
  - All fields are optional
  - Same validation rules as create

#### `/entities/`
- `workout.entity.ts` - Database table definition
  - Defines columns and data types
  - TypeORM decorators (@Entity, @Column, etc.)
  - Maps to `workouts` table in PostgreSQL

#### Module Files
- `workouts.controller.ts` - **HTTP Layer**
  - Defines REST API endpoints
  - Handles HTTP requests/responses
  - Routes: GET, POST, PATCH, DELETE

- `workouts.service.ts` - **Business Logic Layer**
  - Contains application logic
  - Interacts with database via TypeORM
  - Methods: create, findAll, findOne, update, remove, getStats

- `workouts.module.ts` - **Module Definition**
  - Registers components
  - Exports service for use in other modules
  - Imports TypeORM feature

### Root Files
- `app.module.ts` - **Application Root Module**
  - Imports all feature modules
  - Configures TypeORM connection
  - Sets up global configuration

- `main.ts` - **Entry Point**
  - Creates NestJS application
  - Enables CORS for frontend
  - Sets up global validation pipe
  - Starts server on port 3001

---

## 📂 Frontend Structure Explained

### `/frontend/app/`
**Purpose**: Next.js 13+ App Router pages

- `page.tsx` - **Main Application Page**
  - Orchestrates all components
  - Manages state for workouts and stats
  - Handles data fetching
  - Responsive layout with header and footer

- `layout.tsx` - **Root Layout**
  - Wraps all pages
  - Contains HTML structure
  - Loads fonts and global styles

- `globals.css` - **Global Styles**
  - Tailwind CSS imports
  - Custom CSS variables
  - Global styling rules

### `/frontend/components/`
**Purpose**: Reusable React components

- `WorkoutForm.tsx` - **Add Workout Component**
  - Form inputs for exercise data
  - Local state management
  - Form validation
  - API call on submit
  - Error handling

- `WorkoutList.tsx` - **Workout Display Component**
  - Maps through workout array
  - Formats dates
  - Delete button for each workout
  - Empty state handling

- `StatsCard.tsx` - **Statistics Component**
  - Displays total workouts
  - Shows total duration
  - Shows total calories
  - Grid layout with icons

### `/frontend/lib/`
**Purpose**: Utility functions and services

- `api.ts` - **API Service Layer**
  - Centralizes all backend API calls
  - Type definitions (interfaces)
  - Error handling
  - Functions:
    - `getAllWorkouts()`
    - `getWorkoutStats()`
    - `createWorkout()`
    - `deleteWorkout()`

---

## 🎯 Key File Relationships

### Backend Data Flow
```
HTTP Request
    ↓
Controller (workouts.controller.ts)
    ↓
Service (workouts.service.ts)
    ↓
TypeORM Repository
    ↓
Database Entity (workout.entity.ts)
    ↓
PostgreSQL Database
```

### Frontend Data Flow
```
User Interaction
    ↓
Component (WorkoutForm/WorkoutList)
    ↓
API Service (lib/api.ts)
    ↓
HTTP Request to Backend
    ↓
Update Component State
    ↓
Re-render UI
```

---

## 📝 File Naming Conventions

### Backend (NestJS)
- **Entities**: `*.entity.ts` (e.g., `workout.entity.ts`)
- **DTOs**: `*.dto.ts` (e.g., `create-workout.dto.ts`)
- **Services**: `*.service.ts` (e.g., `workouts.service.ts`)
- **Controllers**: `*.controller.ts` (e.g., `workouts.controller.ts`)
- **Modules**: `*.module.ts` (e.g., `workouts.module.ts`)
- **Config**: `*.config.ts` (e.g., `database.config.ts`)

### Frontend (Next.js)
- **Pages**: `page.tsx` (special Next.js naming)
- **Components**: `PascalCase.tsx` (e.g., `WorkoutForm.tsx`)
- **Utilities**: `camelCase.ts` (e.g., `api.ts`)
- **Styles**: `globals.css`

---

## 🔧 Configuration Files

### Backend
- `package.json` - Dependencies, scripts, project metadata
- `tsconfig.json` - TypeScript compiler options
- `nest-cli.json` - NestJS CLI configuration
- `.env` - Environment variables (not in repo)
- `env-template.txt` - Template for .env

### Frontend
- `package.json` - Dependencies, scripts, project metadata
- `tsconfig.json` - TypeScript compiler options
- `next.config.ts` - Next.js configuration
- `postcss.config.mjs` - PostCSS/Tailwind config
- `eslint.config.mjs` - Linting rules

---

## 📦 Dependencies Overview

### Backend Dependencies
```json
{
  "@nestjs/common": "NestJS core functionality",
  "@nestjs/core": "NestJS core",
  "@nestjs/typeorm": "TypeORM integration",
  "@nestjs/config": "Environment variables",
  "typeorm": "ORM for database",
  "pg": "PostgreSQL driver",
  "class-validator": "DTO validation",
  "class-transformer": "Object transformation"
}
```

### Frontend Dependencies
```json
{
  "next": "React framework",
  "react": "UI library",
  "react-dom": "React DOM rendering",
  "tailwindcss": "CSS framework"
}
```

---

## 🎨 Styling Approach

- **Tailwind CSS**: Utility-first CSS framework
- **Dark Mode**: Automatic dark mode support with `dark:` classes
- **Responsive**: Mobile-first design with `md:`, `lg:` breakpoints
- **Component Styles**: Inline Tailwind classes in components

---

## 🔐 Security Files

### Backend
- `.env` - Stores sensitive database credentials
  - ⚠️ Never commit to Git
  - Listed in `.gitignore`

### Frontend
- No sensitive data stored
- API calls only to localhost backend

---

## 📊 Database Schema Location

Defined in: `backend/src/workouts/entities/workout.entity.ts`

```typescript
@Entity('workouts')
export class Workout {
  @PrimaryGeneratedColumn()
  id: number;
  
  @Column()
  exerciseName: string;
  
  @Column()
  duration: number;
  
  @Column()
  calories: number;
  
  @CreateDateColumn()
  date: Date;
}
```

TypeORM automatically creates this table in PostgreSQL.

---

## 🚀 How to Extend

### Adding a New Feature

1. **Backend**: Create new module folder
   ```
   backend/src/
   └── new-feature/
       ├── dto/
       ├── entities/
       ├── new-feature.controller.ts
       ├── new-feature.service.ts
       └── new-feature.module.ts
   ```

2. **Import in app.module.ts**

3. **Frontend**: Create new API functions in `lib/api.ts`

4. **Frontend**: Create new components in `components/`

### Example: Adding User Authentication
```
backend/src/
└── users/
    ├── dto/
    │   ├── create-user.dto.ts
    │   └── login-user.dto.ts
    ├── entities/
    │   └── user.entity.ts
    ├── users.controller.ts
    ├── users.service.ts
    └── users.module.ts

frontend/
├── components/
│   ├── LoginForm.tsx
│   └── RegisterForm.tsx
└── lib/
    └── auth.ts
```

---

## 📚 Summary

### Backend Philosophy
- **Modular**: Each feature is self-contained
- **Layered**: Controller → Service → Repository
- **Type-Safe**: TypeScript + DTOs + Entities
- **Validated**: class-validator on all inputs

### Frontend Philosophy
- **Component-Based**: Reusable React components
- **Service Layer**: API calls centralized
- **Type-Safe**: TypeScript interfaces
- **Responsive**: Mobile-first design

---

## ✅ Folder Structure Benefits

1. **Easy Navigation**: Clear separation of concerns
2. **Scalability**: Easy to add new features
3. **Maintainability**: Each file has single responsibility
4. **Testability**: Isolated components and services
5. **Team Collaboration**: Clear structure for multiple developers
6. **Best Practices**: Follows NestJS and Next.js conventions

---

**Need to find something?**
- Backend API endpoints → `backend/src/workouts/workouts.controller.ts`
- Database schema → `backend/src/workouts/entities/workout.entity.ts`
- Frontend UI → `frontend/app/page.tsx`
- API calls → `frontend/lib/api.ts`
- Components → `frontend/components/`

---

This structure ensures a clean, professional, and easily understandable codebase! 🎯


