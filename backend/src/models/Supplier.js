import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Supplier = sequelize.define('Supplier', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(150),
    allowNull: false
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(100)
  },
  address: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  city: DataTypes.STRING(50),
  state: DataTypes.STRING(50),
  zipCode: {
    type: DataTypes.STRING(10),
    field: 'zip_code'
  },
  contactPerson: {
    type: DataTypes.STRING(100),
    field: 'contact_person'
  },
  paymentTerms: {
    type: DataTypes.STRING(100),
    field: 'payment_terms'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    field: 'is_active'
  }
}, {
  tableName: 'suppliers',
  timestamps: true,
  updatedAt: 'updated_at',
  createdAt: 'created_at'
});

export default Supplier;
