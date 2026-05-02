import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Purchase from './Purchase.js';
import Medicine from './Medicine.js';

const PurchaseItem = sequelize.define('PurchaseItem', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  purchaseId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'purchase_id',
    references: {
      model: Purchase,
      key: 'id'
    }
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
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  costPerUnit: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'cost_per_unit'
  },
  totalCost: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    field: 'total_cost'
  }
}, {
  tableName: 'purchase_items',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

PurchaseItem.belongsTo(Purchase, { foreignKey: 'purchaseId' });
PurchaseItem.belongsTo(Medicine, { foreignKey: 'medicineId' });

export default PurchaseItem;
