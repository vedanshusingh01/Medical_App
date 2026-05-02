import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import User from './User.js';

const Payment = sequelize.define('Payment', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  paymentType: {
    type: DataTypes.ENUM('sale', 'purchase'),
    allowNull: false,
    field: 'payment_type'
  },
  referenceId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'reference_id'
  },
  paymentDate: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'payment_date'
  },
  paymentTime: {
    type: DataTypes.TIME,
    field: 'payment_time'
  },
  amount: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false
  },
  paymentMethod: {
    type: DataTypes.ENUM('cash', 'card', 'check', 'bank_transfer', 'upi'),
    defaultValue: 'cash',
    field: 'payment_method'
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
  tableName: 'payments',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

Payment.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });

export default Payment;
