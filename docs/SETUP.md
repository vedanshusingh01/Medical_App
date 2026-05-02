# Setup & Installation Guide

Complete step-by-step guide to set up the Pharmacy Management Application.

---

## 📋 Prerequisites

Before starting, ensure you have:

1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/
   - Verify: `node --version` and `npm --version`

2. **PostgreSQL** (v12 or higher)
   - Download from: https://www.postgresql.org/download/
   - Verify: `psql --version`

3. **Git** (optional, for cloning)
   - Download from: https://git-scm.com/

4. **Text Editor or IDE**
   - VS Code, WebStorm, or similar

---

## 🔧 Installation Steps

### Step 1: Extract Project Files

```bash
# Extract the Medical_App folder to your desired location
cd Medical_App
```

### Step 2: Set Up PostgreSQL Database

#### 2.1 Create Database

```bash
# Open PostgreSQL command line
psql -U postgres

# Create database
CREATE DATABASE pharmacy_management;

# Connect to the database
\c pharmacy_management

# Exit
\q
```

#### 2.2 Run Database Schema

```bash
# From Medical_App folder
psql -U postgres -d pharmacy_management -f database/schema.sql
```

**Note:** This creates all necessary tables and indexes.

### Step 3: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your database credentials
# Linux/Mac: nano .env
# Windows: notepad .env
```

**Update .env file:**
```
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pharmacy_management
DB_USER=postgres
DB_PASSWORD=your_postgres_password
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

### Step 4: Frontend Setup

```bash
# Navigate to frontend directory
cd ../frontend

# Install dependencies
npm install

# No additional configuration needed for development
```

### Step 5: Start the Application

#### Terminal 1 - Backend Server

```bash
cd backend
npm run dev

# Expected output:
# [nodemon] starting `node src/server.js`
# Database connection established
# Database synced
# Server running on port 5000
```

#### Terminal 2 - Frontend Application

```bash
cd frontend
npm run dev

# Expected output:
# VITE v5.0.0  ready in 123 ms
# ➜  Local:   http://localhost:5173/
# ➜  press h to show help
```

---

## 🔐 Initial Setup

### 1. Create Admin User

The system comes with a default admin user. You can create additional users via the API:

**Default Admin Credentials:**
- Email: `admin@pharmacy.com`
- Password: `admin123`

### 2. Login

1. Open browser and go to `http://localhost:5173`
2. Login with default credentials
3. **IMPORTANT:** Change password immediately

### 3. Add Initial Data

**Recommended first steps:**
1. Add suppliers
2. Add medicines to inventory
3. Add some test customers
4. Record a test purchase
5. Process a test sale

---

## 📚 Project Structure Quick Reference

```
Medical_App/
├── backend/              # Node.js + Express backend
│   ├── src/
│   │   ├── config/       # Database & auth config
│   │   ├── routes/       # API routes
│   │   ├── models/       # Sequelize models
│   │   ├── middleware/   # Auth, error handling
│   │   ├── controllers/  # Business logic
│   │   └── server.js     # Express app
│   ├── package.json
│   ├── .env              # Configuration file
│   └── .env.example      # Example config
│
├── frontend/             # React + Vite app
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API calls
│   │   ├── context/      # Auth context
│   │   ├── utils/        # Helper functions
│   │   ├── App.jsx       # Main app
│   │   └── main.jsx      # Entry point
│   ├── index.html        # HTML template
│   ├── package.json
│   ├── vite.config.js    # Vite configuration
│   └── tailwind.config.js
│
├── database/             # Database files
│   └── schema.sql        # SQL schema
│
├── docs/                 # Documentation
│   ├── API.md
│   ├── DATABASE_SCHEMA.md
│   ├── SETUP.md
│   └── FEATURES.md
│
└── README.md             # Main readme
```

---

## 🐛 Troubleshooting

### Issue: PostgreSQL Connection Error

**Error:** `Error: connect ECONNREFUSED 127.0.0.1:5432`

**Solution:**
1. Ensure PostgreSQL service is running
   - Windows: Check Services (postgresql-x64)
   - Mac: `brew services start postgresql`
   - Linux: `sudo service postgresql start`
2. Verify database credentials in `.env`
3. Check if database exists: `psql -U postgres -l`

### Issue: Port Already in Use

**Error:** `Error: listen EADDRINUSE :::5000`

**Solution:**
```bash
# Find process using port 5000
lsof -i :5000  # Mac/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process (replace PID)
kill -9 <PID>  # Mac/Linux
taskkill /PID <PID> /F  # Windows
```

### Issue: JWT Error / Token Invalid

**Solution:**
1. Clear browser localStorage
2. Logout and login again
3. Check JWT_SECRET in `.env` is set
4. Restart backend server

### Issue: CORS Error

**Error:** `Access to XMLHttpRequest has been blocked by CORS policy`

**Solution:**
1. Verify CORS_ORIGIN in `.env` matches frontend URL
2. Check CORS_ORIGIN is `http://localhost:5173` for development
3. Restart backend after changing `.env`

### Issue: Dependencies Installation Failed

**Solution:**
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

---

## 🚀 Production Deployment

### 1. Environment Variables

**Update .env for production:**
```
PORT=5000
NODE_ENV=production
DB_HOST=your.database.host
DB_PORT=5432
DB_NAME=pharmacy_management
DB_USER=postgres
DB_PASSWORD=strong_password
JWT_SECRET=generate_random_long_string
JWT_EXPIRE=7d
CORS_ORIGIN=https://your-domain.com
```

### 2. Build Frontend

```bash
cd frontend
npm run build

# Output: dist/ folder ready for deployment
```

### 3. Backend Deployment

```bash
# Install production dependencies
npm install --production

# Start with PM2 (recommended)
npm install -g pm2
pm2 start src/server.js --name "pharmacy-api"
```

### 4. Database Backup

```bash
# Regular backups
pg_dump pharmacy_management > backup_$(date +%Y%m%d).sql

# Restore from backup
psql pharmacy_management < backup_20260502.sql
```

---

## 📝 Development Tips

### 1. Running with Nodemon (Auto-restart)

Backend automatically restarts on file changes when running:
```bash
npm run dev
```

### 2. Database Reset (Development Only)

```bash
# Drop and recreate database
psql -U postgres -c "DROP DATABASE pharmacy_management;"
psql -U postgres -c "CREATE DATABASE pharmacy_management;"
psql -U postgres -d pharmacy_management -f database/schema.sql
```

### 3. Access Database Directly

```bash
psql -U postgres -d pharmacy_management

# Common commands
\dt              # List tables
\d medicines     # Describe table
SELECT * FROM medicines;  # Query data
\q               # Quit
```

### 4. View API Requests

Enable logging in backend:
```javascript
// In backend/src/config/database.js
logging: console.log  // Change to true for development
```

---

## ✅ Verification Checklist

- [ ] Node.js installed and working
- [ ] PostgreSQL installed and running
- [ ] Database created
- [ ] Schema imported
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] .env file configured correctly
- [ ] Backend server running on port 5000
- [ ] Frontend running on port 5173
- [ ] Can login with default credentials
- [ ] Dashboard loads without errors

---

## 📞 Getting Help

If you encounter issues:

1. Check error messages carefully
2. Review troubleshooting section above
3. Check database connectivity
4. Verify all credentials
5. Check browser console for errors
6. Check backend console for errors
7. Review documentation files

---

**Last Updated:** May 2, 2026
**Version:** 1.0.0
