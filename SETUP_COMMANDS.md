# 📋 Setup Commands (Copy & Paste)

This file contains all commands needed to set up and run the application.

---

## 1. PostgreSQL Database Setup

### Windows (SQL Shell - psql)
```sql
-- Open SQL Shell from Start Menu, login with your password, then run:
CREATE DATABASE fitness_tracker;
\l
\q
```

### Mac/Linux (Terminal)
```bash
psql -U postgres
# Enter password, then:
# CREATE DATABASE fitness_tracker;
# \l
# \q
```

---

## 2. Backend Setup

### Install Dependencies
```bash
cd backend
npm install
```

### Create .env File

**Windows (PowerShell):**
```powershell
cd backend
Copy-Item env-template.txt .env
notepad .env
```

**Mac/Linux:**
```bash
cd backend
cp env-template.txt .env
nano .env  # or use your preferred editor
```

**Edit .env file with your PostgreSQL password:**
```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_actual_password_here
DB_NAME=fitness_tracker
PORT=3001
```

### Start Backend Server
```bash
cd backend
npm run start:dev
```

**Expected Output:**
```
🚀 Backend is running on: http://localhost:3001
```

---

## 3. Frontend Setup

### Open New Terminal Window

### Install Dependencies
```bash
cd frontend
npm install
```

### Start Frontend Server
```bash
npm run dev
```

**Expected Output:**
```
  ▲ Next.js 16.1.1
  - Local:        http://localhost:3000
```

---

## 4. Verify Installation

### Test Backend API
```bash
# In a new terminal window
curl http://localhost:3001/workouts
# Should return: []

curl http://localhost:3001/workouts/stats
# Should return: {"totalWorkouts":0,"totalCalories":0,"totalDuration":0}
```

### Test Frontend
- Open browser: http://localhost:3000
- You should see the Fitness Tracker app

---

## 5. Test Full Integration

### Add a Workout via API
```bash
curl -X POST http://localhost:3001/workouts \
  -H "Content-Type: application/json" \
  -d "{\"exerciseName\":\"Running\",\"duration\":30,\"calories\":300}"
```

### Check Frontend
- Refresh http://localhost:3000
- You should see the workout appear!

---

## Quick Troubleshooting

### Check if PostgreSQL is Running

**Windows:**
```powershell
# Press Win + R, type: services.msc
# Look for: postgresql-x64-XX
```

**Mac:**
```bash
brew services list | grep postgresql
```

**Linux:**
```bash
sudo systemctl status postgresql
```

### Start PostgreSQL if Not Running

**Windows:**
- Services → Right-click postgresql-x64-XX → Start

**Mac:**
```bash
brew services start postgresql
```

**Linux:**
```bash
sudo systemctl start postgresql
```

---

## Stop All Services

```bash
# In terminal running backend: Ctrl + C
# In terminal running frontend: Ctrl + C
```

---

## Reset Database (if needed)

```bash
psql -U postgres
# DROP DATABASE fitness_tracker;
# CREATE DATABASE fitness_tracker;
# \q
```

Then restart backend to recreate tables.

---

## Development Tips

### Backend Hot Reload
- Backend automatically restarts on file changes
- Save any `.ts` file to see changes

### Frontend Hot Reload
- Frontend automatically refreshes on file changes
- Save any `.tsx` or `.ts` file

### View Database Contents
```bash
psql -U postgres -d fitness_tracker
# SELECT * FROM workouts;
# \q
```

---

## Common Port Conflicts

### Backend Port 3001 Already in Use

**Find and Kill Process:**

**Windows:**
```powershell
netstat -ano | findstr :3001
taskkill /PID <PID_NUMBER> /F
```

**Mac/Linux:**
```bash
lsof -ti:3001 | xargs kill -9
```

### Frontend Port 3000 Already in Use

**Use Different Port:**
```bash
cd frontend
PORT=3002 npm run dev
```

Then update `frontend/lib/api.ts` if needed.

---

## Install All Dependencies at Once

### Windows (PowerShell)
```powershell
# Run from project root (lab15/)
cd backend; npm install; cd ../frontend; npm install; cd ..
```

### Mac/Linux (Bash)
```bash
# Run from project root (lab15/)
(cd backend && npm install) && (cd frontend && npm install)
```

---

## Full Reset

```bash
# Remove all node_modules
cd backend
rm -rf node_modules package-lock.json
cd ../frontend
rm -rf node_modules package-lock.json

# Reinstall
cd ../backend
npm install
cd ../frontend
npm install
```

---

## Package Versions Used

### Backend
- NestJS: ^11.0.1
- TypeORM: ^0.3.19
- PostgreSQL Driver (pg): ^8.11.3

### Frontend
- Next.js: 16.1.1
- React: 19.2.3

---

## Environment Variables Reference

### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| DB_HOST | Database host | localhost |
| DB_PORT | Database port | 5432 |
| DB_USERNAME | Database user | postgres |
| DB_PASSWORD | Database password | your_password |
| DB_NAME | Database name | fitness_tracker |
| PORT | Backend server port | 3001 |

---

## Success Checklist

- [ ] PostgreSQL installed and running
- [ ] Database `fitness_tracker` created
- [ ] Backend dependencies installed
- [ ] Backend .env file created with correct password
- [ ] Backend running on port 3001
- [ ] Frontend dependencies installed
- [ ] Frontend running on port 3000
- [ ] Can see Fitness Tracker app in browser
- [ ] Can add a workout
- [ ] Can see workout in history
- [ ] Can delete a workout
- [ ] Statistics update correctly

---

**All set? Start coding! 🚀**

Need detailed explanations? Check:
- [README.md](./README.md) - Complete documentation
- [QUICK_START.md](./QUICK_START.md) - Step-by-step guide
- [POSTGRESQL_SETUP_GUIDE.md](./POSTGRESQL_SETUP_GUIDE.md) - Database details
- [ARCHITECTURE.md](./ARCHITECTURE.md) - How it all works


