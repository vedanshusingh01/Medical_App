import User from './User.js';
import Supplier from './Supplier.js';
import Medicine from './Medicine.js';
import Purchase from './Purchase.js';
import PurchaseItem from './PurchaseItem.js';
import Customer from './Customer.js';
import Sale from './Sale.js';
import SaleItem from './SaleItem.js';
import Payment from './Payment.js';
import StockHistory from './StockHistory.js';

export const setupAssociations = () => {
  // User associations
  User.hasMany(Purchase, { foreignKey: 'userId', onDelete: 'SET NULL' });
  User.hasMany(Sale, { foreignKey: 'userId', onDelete: 'SET NULL' });

  // Supplier associations
  Supplier.hasMany(Purchase, { foreignKey: 'supplierId', onDelete: 'RESTRICT' });
  Purchase.belongsTo(Supplier, { foreignKey: 'supplierId' });

  // Purchase associations
  Purchase.hasMany(PurchaseItem, { foreignKey: 'purchaseId', onDelete: 'CASCADE' });
  Purchase.belongsTo(User, { foreignKey: 'userId' });
  Purchase.hasMany(Payment, { foreignKey: 'purchaseId', onDelete: 'CASCADE' });

  // PurchaseItem associations
  PurchaseItem.belongsTo(Purchase, { foreignKey: 'purchaseId' });
  PurchaseItem.belongsTo(Medicine, { foreignKey: 'medicineId' });
  Medicine.hasMany(PurchaseItem, { foreignKey: 'medicineId', onDelete: 'RESTRICT' });

  // Customer associations
  Customer.hasMany(Sale, { foreignKey: 'customerId', onDelete: 'SET NULL' });
  Customer.hasMany(Payment, { foreignKey: 'customerId', onDelete: 'SET NULL' });

  // Sale associations
  Sale.belongsTo(Customer, { foreignKey: 'customerId' });
  Sale.belongsTo(User, { foreignKey: 'userId' });
  Sale.hasMany(SaleItem, { foreignKey: 'saleId', onDelete: 'CASCADE' });
  Sale.hasMany(Payment, { foreignKey: 'saleId', onDelete: 'CASCADE' });

  // SaleItem associations
  SaleItem.belongsTo(Sale, { foreignKey: 'saleId' });
  SaleItem.belongsTo(Medicine, { foreignKey: 'medicineId' });
  Medicine.hasMany(SaleItem, { foreignKey: 'medicineId', onDelete: 'RESTRICT' });

  // Payment associations
  Payment.belongsTo(Purchase, { foreignKey: 'purchaseId', constraints: false });
  Payment.belongsTo(Sale, { foreignKey: 'saleId', constraints: false });
  Payment.belongsTo(Customer, { foreignKey: 'customerId' });

  // StockHistory associations
  StockHistory.belongsTo(Medicine, { foreignKey: 'medicineId' });
  Medicine.hasMany(StockHistory, { foreignKey: 'medicineId', onDelete: 'CASCADE' });
};

export default setupAssociations;
