import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Sale from './Sale.js';
import Medicine from './Medicine.js';

const SaleItem = sequelize.define('SaleItem', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  saleId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'sale_id',
    references: {
      model: Sale,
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
  medicineName: {
    type: DataTypes.STRING(200),
    allowNull: false,
    field: 'medicine_name'
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  sellingPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'selling_price'
  },
  totalPrice: {
    type: DataTypes.DECIMAL(12, 2),
    allowNull: false,
    field: 'total_price'
  }
}, {
  tableName: 'sale_items',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false
});

SaleItem.belongsTo(Sale, { foreignKey: 'saleId' });
SaleItem.belongsTo(Medicine, { foreignKey: 'medicineId' });

export default SaleItem;
