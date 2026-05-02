# Features & User Guide

Comprehensive guide to using all features of the Pharmacy Management Application.

---

## 📊 Dashboard

The dashboard provides an at-a-glance overview of your pharmacy's performance.

### Key Metrics
- **Today's Sales** - Total revenue generated today
- **Outstanding Dues** - Total amount customers owe
- **Low Stock Items** - Count of medicines below reorder level
- **Expiring Soon** - Medicines expiring within 30 days

### Quick Actions
- ➕ **New Sale/Billing** - Quick access to billing system
- ➕ **Add New Medicine** - Add medicines to inventory
- ➕ **Record Purchase** - Record wholesale purchases
- ➕ **Add Customer** - Add new customer records

### System Status
- Database connection status
- API availability
- Last sync timestamp

---

## 💊 Medicines Inventory

### Features
- **Add Medicines** - Add new medicines with all details
- **Search** - Find medicines by name or composition
- **Filter** - Filter by expiry status or stock level
- **Stock Tracking** - Monitor current stock levels
- **Expiry Management** - Automatic alerts for expiring medicines

### Adding a Medicine

1. Click **+ Add Medicine** button
2. Fill in details:
   - **Medicine Name** - Product name
   - **Composition** - Salt/active ingredient
   - **Batch Number** - Unique batch identifier
   - **Selling Price** - Retail price
   - **Stock Quantity** - Current stock (optional, updated on purchase)
   - **Expiry Date** - Important for alerts
3. Click **Save**

### Stock Status Indicators

- 🟢 **In Stock** - Stock above reorder level
- 🟡 **Low Stock** - Stock at or below reorder level
- 🔴 **Expired** - Expiry date has passed
- 🟠 **Expiring Soon** - Expiring within 30 days

### Alerts

- **Low Stock Alert** - Displayed when stock falls below reorder level
- **Expiry Alert** - Displayed for medicines expiring within 60 days
- **Expired Alert** - Displayed for expired medicines (cannot be sold)

---

## 💳 Billing/Sales System

### Quick Billing Process (Under 10 seconds)

1. **Select Medicine**
   - Click "Select Medicine" dropdown
   - Choose medicine from list (shows available stock)

2. **Add Quantity**
   - Enter quantity needed
   - System validates stock availability

3. **Click Add**
   - Item added to billing cart

4. **Repeat** as needed

5. **Select Customer** (Optional)
   - Choose existing customer or leave for walk-in

6. **Enter Payment**
   - Enter amount paid
   - System calculates balance due

7. **Complete Sale**
   - Click "Complete Sale"
   - Invoice generated
   - Stock updated automatically

### Payment Types
- **Full Payment** - Complete payment made
- **Partial Payment** - Part payment with remaining due
- **No Payment** - All due (credit sale)

### Invoice Details
- Unique invoice number
- Date and time
- Items with quantities and prices
- Total amount
- Payment status
- Customer name (if applicable)

---

## 👥 Customer Management

### Adding a Customer

1. Click **+ Add Customer**
2. Fill details:
   - **Name** - First and last name
   - **Phone** - Mobile number (unique)
   - **Email** - Optional
   - **Address** - Full address
   - **Disease/Diagnosis** - Medical history (optional)
3. Click **Save**

### Customer Records

Each customer has:
- **Purchase History** - All past transactions
- **Total Billed** - Total amount invoiced
- **Amount Paid** - Total amount paid
- **Amount Due** - Outstanding balance

### Viewing Customer Details

1. Click on customer from list
2. View:
   - Personal information
   - Complete purchase history
   - Payment status
   - Outstanding dues

### Due Management

1. Go to **Customers** > **With Dues**
2. Filter shows only customers with pending dues
3. Click customer to see details
4. Record payments as received

---

## 🛒 Wholesale Purchases

### Recording a Purchase

1. Click **+ New Purchase**
2. Select supplier
3. Enter invoice number and date
4. Add items:
   - Select medicine
   - Enter quantity
   - Enter cost per unit
   - Click "Add Item"
5. Review purchase summary
6. Click **Save Purchase**

### Purchase Tracking

- **Invoice Number** - Unique identifier
- **Supplier** - Which supplier
- **Date** - Purchase date
- **Items** - List of medicines purchased
- **Costs** - Unit and total costs
- **Payment Status** - Pending/Partial/Paid

### Stock Updates

When a purchase is recorded:
- ✅ Stock quantity automatically updated
- ✅ Purchase history recorded
- ✅ Payment status tracked

### Payment Recording

1. Go to purchase details
2. Click **Record Payment**
3. Enter amount paid
4. Payment status updates automatically

---

## 💰 Credit & Due Management

### Outstanding Dues Dashboard

Access from **Customers > With Dues**

Shows:
- Customer name and phone
- Total amount due
- Due date (if tracked)
- Last transaction date

### Payment Recording

Two ways to record payments:

**Method 1: From Sales**
1. Open sale/bill
2. Click "Record Payment"
3. Enter amount
4. Customer due updated automatically

**Method 2: From Customer Record**
1. Open customer
2. Click "Add Payment"
3. Enter amount and date
4. Payment recorded and dues adjusted

### Due Reports

Generate reports to see:
- Total outstanding dues
- Customers with highest dues
- Payment history
- Due aging (overdue amounts)

---

## 📊 Reports & Analytics

### Dashboard Report
- Today's sales total
- Outstanding dues
- Low stock count
- Expiring medicines count

### Sales Report

**Access:** Dashboard or Reports menu

**Options:**
- **Frequency:** Daily, Weekly, Monthly
- **Period:** Select date range
- **Metrics:**
  - Total sales amount
  - Number of transactions
  - Average transaction value

### Inventory Report

**Shows:**
- Total medicines in stock
- Total inventory value
- Low stock items
- Expiring medicines
- Expired medicines

**Uses:**
- Stock reordering decisions
- Inventory valuation
- Expiry tracking

### Customer Due Report

**Shows:**
- All customers with outstanding dues
- Amount due per customer
- Total outstanding amount
- Customer contact information

### Profit Report

**Shows:**
- Total revenue
- Total cost of goods sold
- Profit amount
- Profit margin percentage

---

## ⚠️ Alerts & Notifications

### In-Application Alerts

1. **Low Stock Alert**
   - Shows when medicine stock ≤ reorder level
   - Displays count on dashboard
   - List available in medicines page

2. **Expiry Alert**
   - Shows medicines expiring within 30 days
   - Shows expired medicines (cannot be sold)
   - List available in medicines page

3. **Outstanding Dues Alert**
   - Shows customers with pending dues
   - Displays total outstanding amount
   - Available in customers section

### System Notifications

- Sale completed successfully
- Payment recorded
- Stock updated
- New purchase recorded

---

## 🔐 User Management

### Admin Features

**Admin can:**
- Create and manage staff accounts
- Add medicines and suppliers
- Record purchases
- View all reports
- Manage payment status
- Edit customer records

**Access:** Settings > Users (when implemented)

### Staff Features

**Staff can:**
- Process sales/billing
- View inventory
- See reports
- Add customers
- Record payments

---

## 🔍 Search & Filters

### Medicine Search

**Search by:**
- Medicine name
- Composition/Salt
- Batch number
- Manufacturer

**Filter by:**
- Expiry status (expired, expiring soon)
- Stock status (low stock, in stock)
- Category

### Customer Search

**Search by:**
- First name / Last name
- Phone number
- Email

**Filter by:**
- Customers with dues
- Active/Inactive

### Transaction Search

**Search by:**
- Date range
- Customer name
- Invoice number

---

## 📱 Mobile-Friendly Features

The application is optimized for:
- **Tablets** - Ideal for cashier checkout
- **Large Screens** - For better visibility
- **Touch Input** - Large buttons for quick use
- **Responsive Design** - Adapts to any screen size

### Tips for Mobile Use
- Use landscape orientation for billing
- Tap large buttons for quick input
- Use voice-to-text for customer notes
- Minimize unnecessary navigation

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Alt + N` | New Sale (when implemented) |
| `Alt + M` | Go to Medicines |
| `Alt + C` | Go to Customers |
| `Esc` | Close modal/popup |
| `Tab` | Move to next field |
| `Enter` | Submit form |

---

## 💡 Tips & Best Practices

### 1. Daily Operations
- Start day by checking low stock items
- Review expiring medicines
- Check outstanding dues
- Verify opening stock

### 2. Billing
- Always search for existing customers before adding new
- Enter full customer details for credit sales
- Verify stock before completing sale
- Keep payment records updated

### 3. Stock Management
- Update reorder levels based on sales patterns
- Record all purchases immediately
- Check for expired medicines regularly
- Maintain batch-wise tracking

### 4. Financial Tracking
- Record all payments immediately
- Follow up on overdue accounts
- Maintain accurate stock costs
- Monitor profit margins

### 5. Data Entry
- Use consistent name formats
- Keep notes brief and relevant
- Update customer information regularly
- Backup data regularly

---

## 🆘 Common Issues & Solutions

### Issue: Can't complete sale (Insufficient stock)

**Solution:**
- Check current stock in medicines list
- Add purchase order if stock low
- Wait for purchase to be completed
- Then retry sale

### Issue: Customer not found

**Solution:**
- Search with partial name
- Check if customer is marked inactive
- Add new customer if needed
- Try different search terms

### Issue: Payment not recorded

**Solution:**
- Ensure amount entered is valid
- Check payment method selected
- Verify internet connection
- Retry payment recording

### Issue: Medicine not updating stock

**Solution:**
- Refresh page
- Verify purchase was saved
- Check medicine ID is correct
- Restart backend if needed

---

## 📞 Support

For additional help or issues:
1. Check this guide
2. Review API documentation
3. Check database schema
4. Review setup guide
5. Contact support team

---

**Last Updated:** May 2, 2026
**Version:** 1.0.0
