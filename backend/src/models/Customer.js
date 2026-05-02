import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Customer = sequelize.define('Customer', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  firstName: {
    type: DataTypes.STRING(100),
    allowNull: false,
    field: 'first_name'
  },
  lastName: {
    type: DataTypes.STRING(100),
    field: 'last_name'
  },
  phone: {
    type: DataTypes.STRING(20),
    unique: true,
    allowNull: false
  },
  email: DataTypes.STRING(100),
  address: DataTypes.TEXT,
  city: DataTypes.STRING(50),
  state: DataTypes.STRING(50),
  zipCode: {
    type: DataTypes.STRING(10),
    field: 'zip_code'
  },
  diseaseDiagnosis: {
    type: DataTypes.TEXT,
    field: 'disease_diagnosis'
  },
  notes: DataTypes.TEXT,
  totalBilled: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0,
    field: 'total_billed'
  },
  totalPaid: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0,
    field: 'total_paid'
  },
  totalDue: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0,
    field: 'total_due'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    field: 'is_active'
  }
}, {
  tableName: 'customers',
  timestamps: true,
  updatedAt: 'updated_at',
  createdAt: 'created_at'
});

export default Customer;
