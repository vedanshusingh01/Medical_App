import Purchase from '../models/Purchase.js';
import PurchaseItem from '../models/PurchaseItem.js';
import Medicine from '../models/Medicine.js';
import Supplier from '../models/Supplier.js';
import { AppError } from '../middleware/errorHandler.js';
import sequelize from '../config/database.js';

export const createPurchase = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const { supplierId, invoiceNumber, purchaseDate, items } = req.body;

    // Validate supplier exists
    const supplier = await Supplier.findByPk(supplierId, { transaction });
    if (!supplier) {
      throw new AppError('Supplier not found', 404);
    }

    let totalAmount = 0;
    let totalItems = 0;

    // Calculate totals and validate medicines
    for (const item of items) {
      const medicine = await Medicine.findByPk(item.medicineId, { transaction });
      if (!medicine) {
        throw new AppError(`Medicine with ID ${item.medicineId} not found`, 404);
      }
      const itemTotal = item.quantity * item.costPerUnit;
      totalAmount += itemTotal;
      totalItems += item.quantity;
    }

    // Create purchase
    const purchase = await Purchase.create({
      supplierId,
      invoiceNumber,
      purchaseDate,
      totalAmount,
      totalItems,
      amountDue: totalAmount,
      createdBy: req.user.userId
    }, { transaction });

    // Create purchase items and update medicine stock
    for (const item of items) {
      await PurchaseItem.create({
        purchaseId: purchase.id,
        medicineId: item.medicineId,
        quantity: item.quantity,
        costPerUnit: item.costPerUnit,
        totalCost: item.quantity * item.costPerUnit
      }, { transaction });

      // Update medicine stock
      const medicine = await Medicine.findByPk(item.medicineId, { transaction });
      await medicine.update({
        quantityInStock: medicine.quantityInStock + item.quantity
      }, { transaction });
    }

    await transaction.commit();

    const purchaseWithItems = await Purchase.findByPk(purchase.id, {
      include: [
        { model: PurchaseItem, include: [Medicine] },
        { model: Supplier }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Purchase created successfully',
      data: purchaseWithItems
    });
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

export const getPurchases = async (req, res, next) => {
  try {
    const { supplierId, paymentStatus } = req.query;
    const whereCondition = {};

    if (supplierId) whereCondition.supplierId = supplierId;
    if (paymentStatus) whereCondition.paymentStatus = paymentStatus;

    const purchases = await Purchase.findAll({
      where: whereCondition,
      include: [
        { model: Supplier },
        { model: PurchaseItem, include: [Medicine] }
      ],
      order: [['purchase_date', 'DESC']]
    });

    res.json({
      success: true,
      data: purchases
    });
  } catch (error) {
    next(error);
  }
};

export const getPurchaseById = async (req, res, next) => {
  try {
    const purchase = await Purchase.findByPk(req.params.id, {
      include: [
        { model: Supplier },
        { model: PurchaseItem, include: [Medicine] }
      ]
    });

    if (!purchase) {
      throw new AppError('Purchase not found', 404);
    }

    res.json({
      success: true,
      data: purchase
    });
  } catch (error) {
    next(error);
  }
};

export const updatePurchasePayment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { amountPaid } = req.body;

    const purchase = await Purchase.findByPk(id);
    if (!purchase) {
      throw new AppError('Purchase not found', 404);
    }

    const newAmountPaid = purchase.amountPaid + amountPaid;
    const newAmountDue = purchase.totalAmount - newAmountPaid;
    let paymentStatus = 'pending';

    if (newAmountDue <= 0) {
      paymentStatus = 'paid';
    } else if (newAmountPaid > 0) {
      paymentStatus = 'partial';
    }

    await purchase.update({
      amountPaid: newAmountPaid,
      amountDue: Math.max(0, newAmountDue),
      paymentStatus
    });

    res.json({
      success: true,
      message: 'Payment updated successfully',
      data: purchase
    });
  } catch (error) {
    next(error);
  }
};
