# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All requests (except `/auth/login` and `/auth/register`) require a JWT token in the `Authorization` header:
```
Authorization: Bearer <your_token>
```

---

## 🔐 Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

```json
{
  "username": "staff1",
  "email": "staff@pharmacy.com",
  "password": "password123",
  "fullName": "Staff Member",
  "role": "staff"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "username": "staff1",
    "email": "staff@pharmacy.com",
    "role": "staff"
  }
}
```

### 2. Login
**POST** `/auth/login`

```json
{
  "email": "admin@pharmacy.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@pharmacy.com",
    "fullName": "Admin User",
    "role": "admin"
  }
}
```

### 3. Get Profile
**GET** `/auth/profile`

**Response:**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@pharmacy.com",
    "fullName": "Admin User",
    "role": "admin"
  }
}
```

---

## 💊 Medicine Endpoints

### 1. Get All Medicines
**GET** `/medicines`

**Query Parameters:**
- `search` - Search by name or composition
- `expiryFilter` - Filter: `expired`, `expiringSoon`
- `stockFilter` - Filter: `lowStock`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Aspirin",
      "saltComposition": "Acetylsalicylic Acid",
      "quantityInStock": 100,
      "sellingPrice": 5.00,
      "expiryDate": "2026-12-31",
      "batchNumber": "BATCH001"
    }
  ]
}
```

### 2. Create Medicine (Admin Only)
**POST** `/medicines`

```json
{
  "name": "Paracetamol",
  "saltComposition": "Paracetamol 500mg",
  "manufacturer": "ABC Pharma",
  "batchNumber": "BATCH002",
  "expiryDate": "2026-12-31",
  "purchasePrice": 2.00,
  "sellingPrice": 5.00,
  "quantityInStock": 500,
  "reorderLevel": 50,
  "unit": "pieces",
  "category": "Pain Relief"
}
```

### 3. Update Medicine (Admin Only)
**PUT** `/medicines/:id`

```json
{
  "quantityInStock": 450,
  "sellingPrice": 5.50
}
```

### 4. Get Low Stock Medicines
**GET** `/medicines/low-stock`

### 5. Get Expiring Medicines
**GET** `/medicines/expiring?days=30`

---

## 🏢 Supplier Endpoints

### 1. Get All Suppliers
**GET** `/suppliers`

**Query Parameters:**
- `search` - Search by name or phone
- `isActive` - Filter: `true` or `false`

### 2. Create Supplier (Admin Only)
**POST** `/suppliers`

```json
{
  "name": "Wholesale Pharma Ltd",
  "phone": "+91-9876543210",
  "email": "supplier@pharma.com",
  "address": "123 Business Park",
  "city": "Mumbai",
  "state": "Maharashtra",
  "zipCode": "400001",
  "contactPerson": "John Doe",
  "paymentTerms": "Net 30"
}
```

### 3. Update Supplier (Admin Only)
**PUT** `/suppliers/:id`

### 4. Delete Supplier (Admin Only)
**DELETE** `/suppliers/:id`

---

## 🛒 Purchase Endpoints

### 1. Get All Purchases
**GET** `/purchases`

**Query Parameters:**
- `supplierId` - Filter by supplier
- `paymentStatus` - Filter: `pending`, `partial`, `paid`

### 2. Create Purchase (Admin Only)
**POST** `/purchases`

```json
{
  "supplierId": 1,
  "invoiceNumber": "SUP-001",
  "purchaseDate": "2026-05-02",
  "items": [
    {
      "medicineId": 1,
      "quantity": 100,
      "costPerUnit": 2.00
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Purchase created successfully",
  "data": {
    "id": 1,
    "invoiceNumber": "SUP-001",
    "totalAmount": 200.00,
    "amountDue": 200.00,
    "paymentStatus": "pending"
  }
}
```

### 3. Get Purchase by ID
**GET** `/purchases/:id`

### 4. Update Purchase Payment (Admin Only)
**POST** `/purchases/:id/payment`

```json
{
  "amountPaid": 100.00
}
```

---

## 💳 Sale Endpoints

### 1. Get All Sales
**GET** `/sales`

**Query Parameters:**
- `customerId` - Filter by customer
- `paymentStatus` - Filter: `pending`, `partial`, `paid`
- `startDate` - Start date (YYYY-MM-DD)
- `endDate` - End date (YYYY-MM-DD)

### 2. Create Sale
**POST** `/sales`

```json
{
  "customerId": 1,
  "customerName": "John Doe",
  "saleDate": "2026-05-02",
  "saleTime": "14:30:00",
  "items": [
    {
      "medicineId": 1,
      "quantity": 5
    }
  ],
  "amountPaid": 20.00
}
```

### 3. Get Sale by ID
**GET** `/sales/:id`

### 4. Update Sale Payment
**POST** `/sales/:id/payment`

```json
{
  "amountPaid": 5.00
}
```

---

## 👥 Customer Endpoints

### 1. Get All Customers
**GET** `/customers`

**Query Parameters:**
- `search` - Search by name or phone
- `hasDues` - Filter: `true` (only customers with dues)
- `isActive` - Filter: `true` or `false`

### 2. Create Customer (Admin Only)
**POST** `/customers`

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+91-9876543210",
  "email": "john@email.com",
  "address": "123 Main Street",
  "city": "Mumbai",
  "state": "Maharashtra",
  "zipCode": "400001",
  "diseaseDiagnosis": "Hypertension",
  "notes": "Regular customer"
}
```

### 3. Get Customers with Dues
**GET** `/customers/due/list`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "firstName": "John",
      "totalDue": 500.00
    }
  ],
  "totalOutstanding": 5000.00
}
```

### 4. Get Customer Purchase History
**GET** `/customers/:id/history`

### 5. Update Customer (Admin Only)
**PUT** `/customers/:id`

---

## 💰 Payment Endpoints

### 1. Get All Payments
**GET** `/payments`

**Query Parameters:**
- `paymentType` - Filter: `sale` or `purchase`
- `paymentMethod` - Filter: `cash`, `card`, `check`, `bank_transfer`, `upi`
- `startDate` - Start date
- `endDate` - End date

### 2. Record Payment (Admin Only)
**POST** `/payments`

```json
{
  "paymentType": "sale",
  "referenceId": 1,
  "paymentDate": "2026-05-02",
  "paymentTime": "14:30:00",
  "amount": 100.00,
  "paymentMethod": "cash"
}
```

### 3. Get Payments by Type
**GET** `/payments/:type`

Where `:type` is `sale` or `purchase`

---

## 📊 Report Endpoints

### 1. Get Dashboard Stats
**GET** `/reports/dashboard`

**Response:**
```json
{
  "success": true,
  "data": {
    "totalSalesToday": 5000.00,
    "totalOutstandingDues": 25000.00,
    "lowStockMedicines": 5,
    "expiringMedicines": 3
  }
}
```

### 2. Get Sales Report (Admin Only)
**GET** `/reports/sales?startDate=2026-05-01&endDate=2026-05-31&frequency=daily`

### 3. Get Inventory Report (Admin Only)
**GET** `/reports/inventory?category=Pain%20Relief`

### 4. Get Customer Due Report (Admin Only)
**GET** `/reports/customer-due`

### 5. Get Profit Report (Admin Only)
**GET** `/reports/profit?startDate=2026-05-01&endDate=2026-05-31`

---

## Error Responses

### 401 Unauthorized
```json
{
  "success": false,
  "message": "No token provided"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Access denied"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Medicine not found"
}
```

### 400 Bad Request
```json
{
  "success": false,
  "message": "Insufficient stock for Aspirin"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

## Response Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Server Error |

---

## Rate Limiting

Currently, there is no rate limiting. Consider implementing it in production.

---

**Last Updated:** May 2, 2026
