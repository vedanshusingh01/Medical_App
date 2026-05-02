# Pharmacy Management Application

A complete full-stack Pharmacy Management System designed for small-to-medium retail pharmacies. Manage inventory, track sales, handle customer dues, and generate reports all in one place.

## 🎯 Features

### Core Modules
- **Inventory Management** - Track medicines, stock levels, and expiry dates
- **Wholesale Purchases** - Record purchases from suppliers with complete tracking
- **Retail Billing** - Fast and efficient billing system for customers
- **Customer Management** - Maintain customer records and purchase history
- **Credit & Due Management** - Track customer dues and payment status
- **Dashboard & Reports** - Daily, weekly, monthly sales and profit reports
- **Authentication** - Secure JWT-based login system

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT (JSON Web Tokens)
- **ORM**: Sequelize

## 📦 Project Structure

```
Medical_App/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── controllers/
│   │   └── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── database/
│   └── schema.sql
└── docs/
    ├── API.md
    ├── DATABASE_SCHEMA.md
    ├── SETUP.md
    └── FEATURES.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- PostgreSQL (v12+)
- npm or yarn

### Installation

1. **Clone or extract the project**
   ```bash
   cd Medical_App
   ```

2. **Set up Backend**
   ```bash
   cd backend
   npm install
   
   # Create .env file (copy from .env.example)
   # Update database credentials in .env
   ```

3. **Set up Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up Database**
   ```bash
   # Create PostgreSQL database
   createdb pharmacy_management
   
   # Run schema
   psql -U postgres -d pharmacy_management -f ../database/schema.sql
   ```

5. **Start the application**

   **Terminal 1 - Backend:**
   ```bash
   cd backend
   npm run dev
   # Server runs on http://localhost:5000
   ```

   **Terminal 2 - Frontend:**
   ```bash
   cd frontend
   npm run dev
   # Frontend runs on http://localhost:5173
   ```

## 🔐 Default Login Credentials

```
Email: admin@pharmacy.com
Password: admin123
```

**Note:** Change these credentials immediately in production.

## 📖 Documentation

- [API Documentation](./docs/API.md)
- [Database Schema](./docs/DATABASE_SCHEMA.md)
- [Feature Guide](./docs/FEATURES.md)
- [Setup Instructions](./docs/SETUP.md)

## 🎮 Main Features

### 1. Dashboard
- Overview of today's sales
- Outstanding dues summary
- Low stock alerts
- Expiring medicines warning
- Quick action buttons

### 2. Medicines Inventory
- Add/Edit/Delete medicines
- Track batch numbers and expiry dates
- Search by name or composition
- Filter by expiry status and stock level
- Automatic expiry alerts

### 3. Billing/Sales
- Fast billing interface
- Add medicines to bill quickly
- Calculate totals automatically
- Support partial and full payments
- Generate invoices
- Track customer-wise sales

### 4. Customer Management
- Add and manage customer records
- Track purchase history
- Monitor outstanding dues
- Store health/diagnosis information

### 5. Wholesale Purchases
- Record purchases from suppliers
- Manage supplier information
- Track invoices and payment status
- Update inventory automatically

### 6. Reports
- Daily/Weekly/Monthly sales reports
- Inventory reports
- Customer due reports
- Profit estimation
- Export capabilities

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Role-based access control (Admin/Staff)
- Protected API endpoints
- CORS configuration

## 📱 UI Features

- Responsive design (Mobile + Tablet + Desktop)
- Large buttons for fast use
- Clear status indicators
- Easy-to-navigate interface
- Real-time data updates

## 🚨 Alerts & Notifications

- ⚠️ Low stock alerts
- 📅 Expiry date alerts (30/60 days)
- 💳 Pending dues reminders
- 📊 Daily sales notifications

## 🔧 Configuration

### Backend (.env)
```
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pharmacy_management
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:5173
```

### Frontend
- Configured in `frontend/src/services/api.js`
- API base URL: `/api`
- Proxy to backend: `http://localhost:5000`

## 📊 Database

The application uses PostgreSQL with the following main tables:
- `users` - Admin/Staff accounts
- `medicines` - Medicine inventory
- `suppliers` - Supplier information
- `purchases` - Wholesale purchases
- `purchase_items` - Line items for purchases
- `sales` - Retail sales/billing
- `sale_items` - Line items for sales
- `customers` - Customer records
- `payments` - Payment tracking
- `stock_history` - Stock movement log

## 🌟 Future Enhancements

- Barcode scanning
- GST/Tax calculation
- WhatsApp/SMS notifications
- Multi-store support
- Offline mode with sync
- Advanced analytics
- Mobile app
- Receipt printing
- Loyalty program

## 🤝 Support & Contribution

For issues or contributions, please refer to the documentation or contact the development team.

## 📄 License

This project is licensed under the MIT License.

---

**Last Updated:** May 2, 2026  
**Version:** 1.0.0
