# 🚀 Quick Start Guide

## Prerequisites Checklist
- [ ] Node.js installed (v18+)
- [ ] PostgreSQL installed
- [ ] PostgreSQL password ready

---

## Step-by-Step Setup (5 Minutes)

### 1️⃣ Setup PostgreSQL Database

**Windows**: Open SQL Shell (psql) from Start Menu
**Mac/Linux**: Open Terminal

```sql
-- Login as postgres user
psql -U postgres

-- Create database
CREATE DATABASE fitness_tracker;

-- Verify database was created
\l

-- Exit
\q
```

---

### 2️⃣ Configure Backend

```bash
# Navigate to backend
cd backend

# Create .env file (copy from template)
# Windows PowerShell:
Copy-Item env-template.txt .env

# Mac/Linux:
cp env-template.txt .env

# Edit .env file and set your PostgreSQL password
# DB_PASSWORD=your_actual_password

# Install dependencies
npm install
```

---

### 3️⃣ Configure Frontend

```bash
# Navigate to frontend (open new terminal)
cd frontend

# Install dependencies
npm install
```

---

### 4️⃣ Run the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run start:dev
```

Wait until you see: `🚀 Backend is running on: http://localhost:3001`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

---

### 5️⃣ Access Application

Open your browser:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001/workouts

---

## Testing It Works

### Test Backend API (in new terminal)

```bash
# Get all workouts (should return empty array initially)
curl http://localhost:3001/workouts

# Create a workout
curl -X POST http://localhost:3001/workouts -H "Content-Type: application/json" -d "{\"exerciseName\":\"Running\",\"duration\":30,\"calories\":300}"

# Get stats
curl http://localhost:3001/workouts/stats
```

### Test Frontend
1. Go to http://localhost:3000
2. Fill in the workout form:
   - Exercise Name: "Running"
   - Duration: 30
   - Calories: 300
3. Click "Add Workout"
4. You should see it appear in the workout history!

---

## Common Commands

### Check if PostgreSQL is Running

**Windows:**
```bash
# Open Services, look for postgresql-x64-XX
```

**Mac:**
```bash
brew services list
```

**Linux:**
```bash
sudo systemctl status postgresql
```

### Stop the Servers

Press `Ctrl + C` in each terminal window

---

## Project Structure Overview

```
backend/
  src/
    config/          → Database configuration
    workouts/        → Workout module (Entity, DTOs, Service, Controller)
    app.module.ts    → Main app module
    main.ts          → Entry point

frontend/
  app/               → Next.js pages
  components/        → React components
  lib/api.ts         → API service layer
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend won't start | Check PostgreSQL is running, verify .env file |
| "Port 3001 already in use" | Kill process using port 3001 or change PORT in .env |
| Can't connect to database | Verify database name, username, password in .env |
| Frontend shows error | Make sure backend is running first |

---

## Next Steps

✅ Add more workouts
✅ Check the statistics
✅ Try deleting a workout
✅ Examine the code structure
✅ Read the API endpoints in README.md

---

## Learning Resources

- **NestJS**: https://docs.nestjs.com
- **Next.js**: https://nextjs.org/docs
- **TypeORM**: https://typeorm.io
- **PostgreSQL**: https://www.postgresql.org/docs

---

**Need More Help?** 
See detailed guides:
- [README.md](./README.md) - Complete documentation
- [POSTGRESQL_SETUP_GUIDE.md](./POSTGRESQL_SETUP_GUIDE.md) - Database setup details


