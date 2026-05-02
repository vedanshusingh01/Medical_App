import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Medicine from './Medicine.js';
import User from './User.js';

const StockHistory = sequelize.define('StockHistory', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  medicineId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'medicine_id',
    references: {
      model: Medicine,
      key: 'id'
    }
  },
  transactionType: {
    type: DataTypes.ENUM('purchase', 'sale', 'adjustment', 'return'),
    allowNull: false,
    field: 'transaction_type'
  },
  quantityChange: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'quantity_change'
  },
  referenceId: {
    type: DataTypes.INTEGER,
    field: 'reference_id'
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
  tableName: 'stock_history',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

StockHistory.belongsTo(Medicine, { foreignKey: 'medicineId' });
StockHistory.belongsTo(User, { foreignKey: 'createdBy', as: 'creator' });

export default StockHistory;
