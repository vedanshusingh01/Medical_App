import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Medicine = sequelize.define('Medicine', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  saltComposition: {
    type: DataTypes.STRING(255),
    field: 'salt_composition'
  },
  manufacturer: DataTypes.STRING(150),
  batchNumber: {
    type: DataTypes.STRING(50),
    allowNull: false,
    field: 'batch_number'
  },
  expiryDate: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'expiry_date'
  },
  purchasePrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'purchase_price'
  },
  sellingPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'selling_price'
  },
  quantityInStock: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'quantity_in_stock'
  },
  reorderLevel: {
    type: DataTypes.INTEGER,
    defaultValue: 10,
    field: 'reorder_level'
  },
  unit: {
    type: DataTypes.STRING(20),
    defaultValue: 'pieces'
  },
  category: DataTypes.STRING(100),
  notes: DataTypes.TEXT
}, {
  tableName: 'medicines',
  timestamps: true,
  updatedAt: 'updated_at',
  createdAt: 'created_at'
});

export default Medicine;
