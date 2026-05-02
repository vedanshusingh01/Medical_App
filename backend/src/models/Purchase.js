import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Supplier from './Supplier.js';
import User from './User.js';

const Purchase = sequelize.define('Purchase', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  supplierId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'supplier_id',
    references: {
      model: Supplier,
      key: 'id'
    }
  },
  invoiceNumber: {
    type: DataTypes.STRING(50),
    unique: true,
    allowNull: false,
    field: 'invoice_number'
  },
  purchaseDate: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'purchase_date'
  },
  totalAmount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    field: 'total_amount'
  },
  totalItems: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'total_items'
  },
  paymentStatus: {
    type: DataTypes.ENUM('pending', 'partial', 'paid'),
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
    allowNull: false,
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
  tableName: 'purchases',
  timestamps: true,
  updatedAt: 'updated_at',
  createdAt: 'created_at'
});

Purchase.belongsTo(Supplier, { foreignKey: 'supplierId' });
Purchase.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });

export default Purchase;
