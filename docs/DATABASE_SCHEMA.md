# Database Schema Documentation

## Overview
The Pharmacy Management System uses PostgreSQL with 12 main tables and 1 additional tracking table for stock history.

---

## Database Tables

### 1. **users** - Admin/Staff Accounts

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role VARCHAR(20) DEFAULT 'staff' CHECK (role IN ('admin', 'staff')),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Purpose:** Store admin and staff login credentials
**Indexes:** `username`, `email`

---

### 2. **suppliers** - Wholesale Suppliers

```sql
CREATE TABLE suppliers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    address TEXT NOT NULL,
    city VARCHAR(50),
    state VARCHAR(50),
    zip_code VARCHAR(10),
    contact_person VARCHAR(100),
    payment_terms VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Purpose:** Store supplier/wholesaler information
**Key Fields:**
- `payment_terms` - Credit terms (e.g., "Net 30")
- `is_active` - Soft delete flag

---

### 3. **medicines** - Product Inventory

```sql
CREATE TABLE medicines (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    salt_composition VARCHAR(255),
    manufacturer VARCHAR(150),
    batch_number VARCHAR(50) NOT NULL,
    expiry_date DATE NOT NULL,
    purchase_price DECIMAL(10, 2) NOT NULL,
    selling_price DECIMAL(10, 2) NOT NULL,
    quantity_in_stock INT DEFAULT 0,
    reorder_level INT DEFAULT 10,
    unit VARCHAR(20) DEFAULT 'pieces',
    category VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Purpose:** Store medicine/product information
**Indexes:** `expiry_date`, `name`, `batch_number`
**Key Fields:**
- `reorder_level` - Trigger low stock alerts when quantity <= this value
- `category` - For filtering and reports

---

### 4. **purchases** - Wholesale Purchases

```sql
CREATE TABLE purchases (
    id SERIAL PRIMARY KEY,
    supplier_id INT NOT NULL REFERENCES suppliers(id) ON DELETE RESTRICT,
    invoice_number VARCHAR(50) UNIQUE NOT NULL,
    purchase_date DATE NOT NULL,
    total_amount DECIMAL(12, 2) NOT NULL,
    total_items INT NOT NULL,
    payment_status VARCHAR(20) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'partial', 'paid')),
    amount_paid DECIMAL(12, 2) DEFAULT 0,
    amount_due DECIMAL(12, 2) NOT NULL,
    notes TEXT,
    created_by INT REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Purpose:** Track wholesale purchases from suppliers
**Indexes:** `purchase_date`, `supplier_id`
**Key Fields:**
- `payment_status` - Tracks payment: pending, partial, or paid
- `amount_due` - Remaining amount to pay

---

### 5. **purchase_items** - Purchase Line Items

```sql
CREATE TABLE purchase_items (
    id SERIAL PRIMARY KEY,
    purchase_id INT NOT NULL REFERENCES purchases(id) ON DELETE CASCADE,
    medicine_id INT NOT NULL REFERENCES medicines(id) ON DELETE RESTRICT,
    quantity INT NOT NULL,
    cost_per_unit DECIMAL(10, 2) NOT NULL,
    total_cost DECIMAL(12, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Purpose:** Store individual items in a purchase
**Relationship:** Many items per purchase (1:N)

---

### 6. **customers** - Retail Customers

```sql
CREATE TABLE customers (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100),
    phone VARCHAR(20) NOT NULL UNIQUE,
    email VARCHAR(100),
    address TEXT,
    city VARCHAR(50),
    state VARCHAR(50),
    zip_code VARCHAR(10),
    disease_diagnosis TEXT,
    notes TEXT,
    total_billed DECIMAL(12, 2) DEFAULT 0,
    total_paid DECIMAL(12, 2) DEFAULT 0,
    total_due DECIMAL(12, 2) DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Purpose:** Store customer information and financial summary
**Indexes:** `phone`, `first_name`, `last_name`
**Key Fields:**
- `disease_diagnosis` - Medical info for reference
- `total_due` - Outstanding amount owed

---

### 7. **sales** - Retail Sales/Billing

```sql
CREATE TABLE sales (
    id SERIAL PRIMARY KEY,
    invoice_number VARCHAR(50) UNIQUE NOT NULL,
    customer_id INT REFERENCES customers(id) ON DELETE SET NULL,
    customer_name VARCHAR(100),
    sale_date DATE NOT NULL,
    sale_time TIME,
    total_items INT NOT NULL,
    subtotal DECIMAL(12, 2) NOT NULL,
    tax_amount DECIMAL(10, 2) DEFAULT 0,
    total_amount DECIMAL(12, 2) NOT NULL,
    payment_status VARCHAR(20) DEFAULT 'pending' CHECK (payment_status IN ('paid', 'partial', 'pending')),
    amount_paid DECIMAL(12, 2) DEFAULT 0,
    amount_due DECIMAL(12, 2) DEFAULT 0,
    notes TEXT,
    created_by INT REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Purpose:** Track all retail sales and billing
**Indexes:** `sale_date`, `customer_id`
**Key Fields:**
- `invoice_number` - Unique bill number
- `payment_status` - Tracks if bill is paid, partially paid, or pending

---

### 8. **sale_items** - Sale Line Items

```sql
CREATE TABLE sale_items (
    id SERIAL PRIMARY KEY,
    sale_id INT NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
    medicine_id INT NOT NULL REFERENCES medicines(id) ON DELETE RESTRICT,
    medicine_name VARCHAR(200) NOT NULL,
    quantity INT NOT NULL,
    selling_price DECIMAL(10, 2) NOT NULL,
    total_price DECIMAL(12, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Purpose:** Store individual items in a sale
**Relationship:** Many items per sale (1:N)

---

### 9. **payments** - Payment Tracking

```sql
CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    payment_type VARCHAR(20) NOT NULL CHECK (payment_type IN ('sale', 'purchase')),
    reference_id INT NOT NULL,
    payment_date DATE NOT NULL,
    payment_time TIME,
    amount DECIMAL(12, 2) NOT NULL,
    payment_method VARCHAR(50) DEFAULT 'cash' CHECK (payment_method IN ('cash', 'card', 'check', 'bank_transfer', 'upi')),
    notes TEXT,
    created_by INT REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Purpose:** Track all payments for sales and purchases
**Indexes:** `payment_date`
**Key Fields:**
- `payment_type` - Type of transaction (sale or purchase)
- `reference_id` - ID of the sale or purchase
- `payment_method` - How payment was made

---

### 10. **stock_history** - Stock Movement Tracking

```sql
CREATE TABLE stock_history (
    id SERIAL PRIMARY KEY,
    medicine_id INT NOT NULL REFERENCES medicines(id) ON DELETE CASCADE,
    transaction_type VARCHAR(50) NOT NULL CHECK (transaction_type IN ('purchase', 'sale', 'adjustment', 'return')),
    quantity_change INT NOT NULL,
    reference_id INT,
    notes TEXT,
    created_by INT REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Purpose:** Maintain audit trail of all stock movements
**Indexes:** `medicine_id`
**Key Fields:**
- `transaction_type` - Type of movement
- `quantity_change` - How many units were added/removed

---

## Entity Relationship Diagram

```
Users (1) ──┐
            ├─→ (1) Purchases
            ├─→ (1) Sales
            ├─→ (1) Payments
            └─→ (1) StockHistory

Suppliers (1) ──→ (N) Purchases

Purchases (1) ──→ (N) PurchaseItems
              ├─→ (N) Payments (via reference_id)
              └─→ (1) Supplier

PurchaseItems (N) ──→ (1) Medicines

Customers (1) ──→ (N) Sales
            └─→ (1) Medicines (via Sales)

Sales (1) ──→ (N) SaleItems
       ├─→ (N) Payments (via reference_id)
       └─→ (1) Customer

SaleItems (N) ──→ (1) Medicines

Medicines (1) ──→ (N) StockHistory
```

---

## Query Examples

### Find Low Stock Items
```sql
SELECT * FROM medicines 
WHERE quantity_in_stock <= reorder_level;
```

### Find Expiring Medicines (within 30 days)
```sql
SELECT * FROM medicines 
WHERE expiry_date BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '30 days';
```

### Customer Due Report
```sql
SELECT first_name, last_name, phone, total_due 
FROM customers 
WHERE total_due > 0 
ORDER BY total_due DESC;
```

### Daily Sales Report
```sql
SELECT sale_date, SUM(total_amount) as daily_sales, COUNT(*) as transaction_count
FROM sales
WHERE sale_date = CURRENT_DATE
GROUP BY sale_date;
```

### Purchase Payment Status
```sql
SELECT invoice_number, total_amount, amount_paid, amount_due, payment_status
FROM purchases
WHERE payment_status != 'paid'
ORDER BY purchase_date DESC;
```

---

## Indexes

For better query performance, the following indexes are created:

```
medicines_expiry
medicines_name
medicines_batch
customers_phone
customers_name
sales_date
sales_customer
purchases_date
purchases_supplier
stock_history_medicine
payments_date
```

---

## Data Integrity

### Foreign Keys
- All references use `ON DELETE` cascade or restrict to maintain data integrity
- Restrict on medicine/supplier to prevent orphaned sales/purchases
- Cascade on item tables to clean up when parent is deleted

### Constraints
- Unique constraints on: `username`, `email`, `phone`, `invoice_number`, `batch_number`
- Check constraints on: `role`, `payment_status`, `transaction_type`, `payment_method`

### Triggers (Recommended for Production)
```sql
-- Auto-update customer totals when sale is created
-- Auto-update medicine stock when purchase/sale items are added
-- Auto-calculate amount_due when payment is recorded
```

---

**Last Updated:** May 2, 2026
