import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Customer from './Customer.js';
import User from './User.js';

const Sale = sequelize.define('Sale', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  invoiceNumber: {
    type: DataTypes.STRING(50),
    unique: true,
    allowNull: false,
    field: 'invoice_number'
  },
  customerId: {
    type: DataTypes.INTEGER,
    field: 'customer_id',
    references: {
      model: Customer,
      key: 'id'
    }
  },
  customerName: {
    type: DataTypes.STRING(100),
    field: 'customer_name'
  },
  saleDate: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'sale_date'
  },
  saleTime: {
    type: DataTypes.TIME,
    field: 'sale_time'
  },
  totalItems: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'total_items'
  },
  subtotal: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  taxAmount: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    field: 'tax_amount'
  },
  totalAmount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    field: 'total_amount'
  },
  paymentStatus: {
    type: DataTypes.ENUM('paid', 'partial', 'pending'),
    defaultValue: 'pending',
    field: 'payment_status'
  },
  amountPaid: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0,
    field: 'amount_paid'
  },
  amountDue: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0,
    field: 'amount_due'
  },
  notes: DataTypes.TEXT,
  createdBy: {
    type: DataTypes.INTEGER,
    field: 'created_by',
    references: {
      model: User,
      key: 'id'
    }
  }
}, {
  tableName: 'sales',
  timestamps: true,
  updatedAt: 'updated_at',
  createdAt: 'created_at'
});

Sale.belongsTo(Customer, { foreignKey: 'customerId' });
Sale.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });

export default Sale;
