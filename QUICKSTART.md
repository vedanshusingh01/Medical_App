# QUICK START GUIDE - Pharmacy Management System

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### Step 2: Set Up Database

**Create Database:**
```bash
psql -U postgres
CREATE DATABASE pharmacy_management;
\q
```

**Import Schema:**
```bash
psql -U postgres -d pharmacy_management -f database/schema.sql
```

### Step 3: Configure Backend

**Edit backend/.env:**
```
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pharmacy_management
DB_USER=postgres
DB_PASSWORD=your_postgres_password
JWT_SECRET=your_jwt_secret_key
CORS_ORIGIN=http://localhost:5173
```

### Step 4: Start Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```

### Step 5: Login

1. Open http://localhost:5173
2. **Email:** admin@pharmacy.com
3. **Password:** admin123
4. Click Login

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `backend/src/server.js` | Main Express app |
| `frontend/src/App.jsx` | React app entry |
| `database/schema.sql` | Database schema |
| `docs/API.md` | Complete API docs |
| `docs/FEATURES.md` | Feature guide |
| `docs/SETUP.md` | Installation help |
| `README.md` | Project overview |

---

## 🛠️ Useful Commands

### Backend
```bash
npm run dev          # Start with auto-reload
npm start            # Start normally
npm test             # Run tests (if configured)
```

### Frontend
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Database
```bash
psql -U postgres -d pharmacy_management
\dt                  # List tables
SELECT * FROM medicines;  # Query data
\q                   # Exit
```

---

## 🎯 First Steps After Login

1. **Add Supplier**
   - Go to Suppliers
   - Click "+ Add Supplier"
   - Fill details

2. **Add Medicines**
   - Go to Medicines
   - Click "+ Add Medicine"
   - Fill medicine details

3. **Record Purchase**
   - Go to Purchases
   - Click "+ New Purchase"
   - Select medicines and quantities

4. **Process a Sale**
   - Go to Billing
   - Select medicines
   - Complete sale

5. **Check Dashboard**
   - View sales, stock, and due statistics

---

## 📞 Troubleshooting

**Error: Database connection failed**
- Ensure PostgreSQL is running
- Check DB credentials in `.env`

**Error: Port already in use**
- Change PORT in `.env`
- Or kill process using the port

**Error: Token invalid**
- Clear browser localStorage
- Login again

**Error: CORS blocked**
- Check CORS_ORIGIN in `.env`
- Restart backend

---

## 📚 Documentation

- **Full Setup:** `docs/SETUP.md`
- **Features:** `docs/FEATURES.md`
- **API Reference:** `docs/API.md`
- **Database Schema:** `docs/DATABASE_SCHEMA.md`

---

## 🔐 Security Notes

⚠️ **Important for Production:**
- Change JWT_SECRET to a long random string
- Change default login credentials
- Enable HTTPS
- Set DB_PASSWORD to strong password
- Use environment variables, not hardcoded values
- Enable rate limiting
- Add API key for sensitive operations

---

## 📊 Application Features

✅ Full inventory management  
✅ Wholesale purchase tracking  
✅ Fast billing system  
✅ Customer management  
✅ Due tracking & payments  
✅ Reports & analytics  
✅ JWT authentication  
✅ Responsive UI  
✅ Expiry alerts  
✅ Low stock alerts  

---

## 🎮 Default Credentials

```
Email: admin@pharmacy.com
Password: admin123
```

⚠️ Change these immediately after first login!

---

## 📞 Support & Issues

1. Check documentation files
2. Review error messages
3. Check browser console (F12)
4. Check backend terminal
5. Verify database connection
6. Restart both servers

---

**Ready to start?** Follow Step 1-5 above and you're good to go! 🎉

For detailed help, see `docs/SETUP.md`
