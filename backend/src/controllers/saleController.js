import Sale from '../models/Sale.js';
import SaleItem from '../models/SaleItem.js';
import Customer from '../models/Customer.js';
import Medicine from '../models/Medicine.js';
import { AppError } from '../middleware/errorHandler.js';
import sequelize from '../config/database.js';

export const createSale = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const { customerId, customerName, saleDate, saleTime, items, amountPaid } = req.body;

    let customer = null;
    let totalAmount = 0;
    let totalItems = 0;

    // Validate medicines and calculate totals
    for (const item of items) {
      const medicine = await Medicine.findByPk(item.medicineId, { transaction });
      if (!medicine) {
        throw new AppError(`Medicine not found`, 404);
      }

      if (medicine.quantityInStock < item.quantity) {
        throw new AppError(`Insufficient stock for ${medicine.name}`, 400);
      }

      const itemTotal = item.quantity * medicine.sellingPrice;
      totalAmount += itemTotal;
      totalItems += item.quantity;
    }

    // Get or create customer
    if (customerId) {
      customer = await Customer.findByPk(customerId, { transaction });
      if (!customer) {
        throw new AppError('Customer not found', 404);
      }
    }

    // Generate invoice number
    const invoiceNumber = `INV-${Date.now()}`;

    // Determine payment status
    let paymentStatus = 'pending';
    if (amountPaid >= totalAmount) {
      paymentStatus = 'paid';
    } else if (amountPaid > 0) {
      paymentStatus = 'partial';
    }

    // Create sale
    const sale = await Sale.create({
      invoiceNumber,
      customerId: customer?.id || null,
      customerName: customer?.firstName || customerName,
      saleDate,
      saleTime,
      totalItems,
      subtotal: totalAmount,
      taxAmount: 0,
      totalAmount,
      paymentStatus,
      amountPaid: amountPaid || 0,
      amountDue: totalAmount - (amountPaid || 0),
      createdBy: req.user.userId
    }, { transaction });

    // Create sale items and update stock
    for (const item of items) {
      const medicine = await Medicine.findByPk(item.medicineId, { transaction });

      await SaleItem.create({
        saleId: sale.id,
        medicineId: item.medicineId,
        medicineName: medicine.name,
        quantity: item.quantity,
        sellingPrice: medicine.sellingPrice,
        totalPrice: item.quantity * medicine.sellingPrice
      }, { transaction });

      // Decrease stock
      await medicine.update({
        quantityInStock: medicine.quantityInStock - item.quantity
      }, { transaction });
    }

    // Update customer totals if applicable
    if (customer) {
      await customer.update({
        totalBilled: customer.totalBilled + totalAmount,
        totalPaid: customer.totalPaid + (amountPaid || 0),
        totalDue: customer.totalDue + (totalAmount - (amountPaid || 0))
      }, { transaction });
    }

    await transaction.commit();

    const saleWithItems = await Sale.findByPk(sale.id, {
      include: [
        { model: SaleItem, include: [Medicine] },
        { model: Customer }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Sale created successfully',
      data: saleWithItems
    });
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

export const getSales = async (req, res, next) => {
  try {
    const { customerId, paymentStatus, startDate, endDate } = req.query;
    const whereCondition = {};

    if (customerId) whereCondition.customerId = customerId;
    if (paymentStatus) whereCondition.paymentStatus = paymentStatus;

    if (startDate && endDate) {
      whereCondition.saleDate = {
        [sequelize.Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const sales = await Sale.findAll({
      where: whereCondition,
      include: [
        { model: SaleItem, include: [Medicine] },
        { model: Customer }
      ],
      order: [['sale_date', 'DESC']]
    });

    res.json({
      success: true,
      data: sales
    });
  } catch (error) {
    next(error);
  }
};

export const getSaleById = async (req, res, next) => {
  try {
    const sale = await Sale.findByPk(req.params.id, {
      include: [
        { model: SaleItem, include: [Medicine] },
        { model: Customer }
      ]
    });

    if (!sale) {
      throw new AppError('Sale not found', 404);
    }

    res.json({
      success: true,
      data: sale
    });
  } catch (error) {
    next(error);
  }
};

export const updateSalePayment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { amountPaid: additionalPayment } = req.body;

    const sale = await Sale.findByPk(id);
    if (!sale) {
      throw new AppError('Sale not found', 404);
    }

    const newAmountPaid = sale.amountPaid + additionalPayment;
    const newAmountDue = sale.totalAmount - newAmountPaid;
    let paymentStatus = 'pending';

    if (newAmountDue <= 0) {
      paymentStatus = 'paid';
    } else if (newAmountPaid > 0) {
      paymentStatus = 'partial';
    }

    // Update sale
    await sale.update({
      amountPaid: newAmountPaid,
      amountDue: Math.max(0, newAmountDue),
      paymentStatus
    });

    // Update customer if exists
    if (sale.customerId) {
      const customer = await Customer.findByPk(sale.customerId);
      if (customer) {
        await customer.update({
          totalPaid: customer.totalPaid + additionalPayment,
          totalDue: customer.totalDue - additionalPayment
        });
      }
    }

    res.json({
      success: true,
      message: 'Payment updated successfully',
      data: sale
    });
  } catch (error) {
    next(error);
  }
};
