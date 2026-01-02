# PostgreSQL Database Setup Guide

This guide will help you set up PostgreSQL database for the Fitness Tracker application.

## Table of Contents
1. [Installing PostgreSQL](#installing-postgresql)
2. [Creating the Database](#creating-the-database)
3. [Configuring the Backend](#configuring-the-backend)
4. [Running the Application](#running-the-application)
5. [Troubleshooting](#troubleshooting)

---

## Installing PostgreSQL

### Windows

1. **Download PostgreSQL**
   - Visit [https://www.postgresql.org/download/windows/](https://www.postgresql.org/download/windows/)
   - Download the installer (Latest version recommended)

2. **Run the Installer**
   - Run the downloaded installer
   - Follow the installation wizard
   - **IMPORTANT**: Remember the password you set for the `postgres` user
   - Default port is `5432` (keep it as is)
   - Install pgAdmin (included with installer) for GUI management

3. **Verify Installation**
   ```bash
   psql --version
   ```

### macOS

1. **Using Homebrew**
   ```bash
   brew install postgresql
   brew services start postgresql
   ```

2. **Or Download from Website**
   - Visit [https://www.postgresql.org/download/macosx/](https://www.postgresql.org/download/macosx/)
   - Download and install Postgres.app

### Linux (Ubuntu/Debian)

```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

---

## Creating the Database

### Method 1: Using Command Line (psql)

1. **Open PostgreSQL Command Line**
   
   **Windows**: 
   - Open Start Menu, search for "SQL Shell (psql)"
   - Or open Command Prompt and run:
     ```bash
     psql -U postgres
     ```

   **macOS/Linux**:
   ```bash
   psql -U postgres
   ```

2. **Enter your password** (the one you set during installation)

3. **Create the Database**
   ```sql
   CREATE DATABASE fitness_tracker;
   ```

4. **Verify the Database**
   ```sql
   \l
   ```
   You should see `fitness_tracker` in the list

5. **Exit psql**
   ```sql
   \q
   ```

### Method 2: Using pgAdmin (GUI)

1. **Open pgAdmin** (installed with PostgreSQL)

2. **Connect to Server**
   - Click on "Servers" in the left panel
   - Right-click on "PostgreSQL"
   - Enter your password

3. **Create Database**
   - Right-click on "Databases"
   - Select "Create" → "Database"
   - Name: `fitness_tracker`
   - Click "Save"

---

## Configuring the Backend

1. **Navigate to Backend Directory**
   ```bash
   cd backend
   ```

2. **Create Environment File**
   Create a file named `.env` in the `backend` folder with the following content:
   
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=your_password_here
   DB_NAME=fitness_tracker
   PORT=3001
   ```
   
   **Important**: Replace `your_password_here` with the password you set for PostgreSQL

3. **Install Dependencies**
   ```bash
   npm install
   ```

---

## Running the Application

### Start Backend (NestJS)

1. **Navigate to backend folder**
   ```bash
   cd backend
   ```

2. **Start the development server**
   ```bash
   npm run start:dev
   ```

3. **Verify Backend is Running**
   - You should see: `🚀 Backend is running on: http://localhost:3001`
   - Database connection logs should appear
   - The `workouts` table will be created automatically

### Start Frontend (Next.js)

1. **Open a new terminal**

2. **Navigate to frontend folder**
   ```bash
   cd frontend
   ```

3. **Install dependencies** (if not already done)
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in Browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - You should see the Fitness Tracker application

---

## Troubleshooting

### Problem: "Connection refused" or "ECONNREFUSED"

**Solution**: 
- Make sure PostgreSQL service is running
  - **Windows**: Check Services (search "Services" in Start Menu), find "postgresql-x64-XX" and start it
  - **macOS**: `brew services start postgresql`
  - **Linux**: `sudo systemctl start postgresql`

### Problem: "password authentication failed for user postgres"

**Solution**:
- Double-check your password in the `.env` file
- Try connecting with psql to verify: `psql -U postgres`

### Problem: "database fitness_tracker does not exist"

**Solution**:
- Make sure you created the database using the steps above
- Check database name is exactly `fitness_tracker` (lowercase)

### Problem: "Port 3001 is already in use"

**Solution**:
- Change the PORT in backend `.env` file to another number (e.g., 3002)
- Update the API_BASE_URL in `frontend/lib/api.ts` accordingly

### Problem: "relation workouts does not exist"

**Solution**:
- Make sure `synchronize: true` is set in `backend/src/config/database.config.ts`
- Restart the backend server
- TypeORM will automatically create the table

---

## Database Schema

The application creates the following table automatically:

### `workouts` Table

| Column       | Type        | Description                    |
|--------------|-------------|--------------------------------|
| id           | INTEGER     | Primary key (auto-increment)   |
| exerciseName | VARCHAR     | Name of the exercise           |
| duration     | INTEGER     | Duration in minutes            |
| calories     | INTEGER     | Calories burned                |
| date         | TIMESTAMP   | When the workout was logged    |

---

## Useful PostgreSQL Commands

```sql
-- List all databases
\l

-- Connect to a database
\c fitness_tracker

-- List all tables
\dt

-- View table structure
\d workouts

-- View all workouts
SELECT * FROM workouts;

-- Delete all workouts (be careful!)
DELETE FROM workouts;

-- Exit psql
\q
```

---

## Security Notes

⚠️ **For Production Deployment**:
- Change `synchronize: true` to `false` in database config
- Use environment variables for sensitive data
- Never commit `.env` file to version control
- Use strong passwords
- Enable SSL for database connection
- Use connection pooling

---

## Additional Resources

- [PostgreSQL Official Documentation](https://www.postgresql.org/docs/)
- [NestJS TypeORM Documentation](https://docs.nestjs.com/techniques/database)
- [TypeORM Documentation](https://typeorm.io/)

---

## Summary

1. ✅ Install PostgreSQL
2. ✅ Create database named `fitness_tracker`
3. ✅ Configure backend `.env` file with database credentials
4. ✅ Install dependencies: `npm install` in both folders
5. ✅ Start backend: `npm run start:dev` in backend folder
6. ✅ Start frontend: `npm run dev` in frontend folder
7. ✅ Access application at http://localhost:3000

If you encounter any issues not covered here, check the error messages carefully and ensure all steps were followed correctly.


