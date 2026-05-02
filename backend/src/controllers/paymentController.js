import Payment from '../models/Payment.js';
import Sale from '../models/Sale.js';
import Purchase from '../models/Purchase.js';
import { AppError } from '../middleware/errorHandler.js';
import { Op } from 'sequelize';

export const recordPayment = async (req, res, next) => {
  try {
    const { paymentType, referenceId, paymentDate, paymentTime, amount, paymentMethod } = req.body;

    // Validate reference exists
    if (paymentType === 'sale') {
      const sale = await Sale.findByPk(referenceId);
      if (!sale) {
        throw new AppError('Sale not found', 404);
      }
    } else if (paymentType === 'purchase') {
      const purchase = await Purchase.findByPk(referenceId);
      if (!purchase) {
        throw new AppError('Purchase not found', 404);
      }
    }

    const payment = await Payment.create({
      paymentType,
      referenceId,
      paymentDate,
      paymentTime,
      amount,
      paymentMethod,
      createdBy: req.user.userId
    });

    res.status(201).json({
      success: true,
      message: 'Payment recorded successfully',
      data: payment
    });
  } catch (error) {
    next(error);
  }
};

export const getPayments = async (req, res, next) => {
  try {
    const { paymentType, startDate, endDate, paymentMethod } = req.query;
    const whereCondition = {};

    if (paymentType) whereCondition.paymentType = paymentType;
    if (paymentMethod) whereCondition.paymentMethod = paymentMethod;

    if (startDate && endDate) {
      whereCondition.paymentDate = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const payments = await Payment.findAll({
      where: whereCondition,
      order: [['payment_date', 'DESC']]
    });

    res.json({
      success: true,
      data: payments
    });
  } catch (error) {
    next(error);
  }
};

export const getPaymentsByType = async (req, res, next) => {
  try {
    const { type } = req.params;
    const { startDate, endDate } = req.query;

    const whereCondition = { paymentType: type };

    if (startDate && endDate) {
      whereCondition.paymentDate = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const payments = await Payment.findAll({
      where: whereCondition,
      order: [['payment_date', 'DESC']]
    });

    const totalAmount = payments.reduce((sum, p) => sum + parseFloat(p.amount), 0);

    res.json({
      success: true,
      data: payments,
      totalAmount
    });
  } catch (error) {
    next(error);
  }
};
