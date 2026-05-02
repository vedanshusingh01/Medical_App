import Sale from '../models/Sale.js';
import Purchase from '../models/Purchase.js';
import Medicine from '../models/Medicine.js';
import Customer from '../models/Customer.js';
import Payment from '../models/Payment.js';
import sequelize from '../config/database.js';
import { Op } from 'sequelize';

export const getDashboardStats = async (req, res, next) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const totalSalesToday = await Sale.sum('totalAmount', {
      where: {
        saleDate: {
          [Op.gte]: today
        }
      }
    }) || 0;

    const totalOutstandingDues = await Customer.sum('totalDue') || 0;

    const lowStockMedicines = await Medicine.count({
      where: sequelize.where(
        sequelize.col('quantity_in_stock'),
        Op.lte,
        sequelize.col('reorder_level')
      )
    });

    const expiringMedicines = await Medicine.count({
      where: {
        expiryDate: {
          [Op.between]: [today, new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)]
        }
      }
    });

    res.json({
      success: true,
      data: {
        totalSalesToday,
        totalOutstandingDues,
        lowStockMedicines,
        expiringMedicines
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getSalesReport = async (req, res, next) => {
  try {
    const { startDate, endDate, frequency } = req.query;

    const whereCondition = {};
    if (startDate && endDate) {
      whereCondition.saleDate = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const sales = await Sale.findAll({ where: whereCondition });

    let report = {};

    if (frequency === 'daily') {
      sales.forEach(sale => {
        const date = sale.saleDate.toISOString().split('T')[0];
        if (!report[date]) {
          report[date] = { totalSales: 0, totalItems: 0, count: 0 };
        }
        report[date].totalSales += parseFloat(sale.totalAmount);
        report[date].totalItems += sale.totalItems;
        report[date].count += 1;
      });
    } else if (frequency === 'monthly') {
      sales.forEach(sale => {
        const month = sale.saleDate.toISOString().slice(0, 7);
        if (!report[month]) {
          report[month] = { totalSales: 0, totalItems: 0, count: 0 };
        }
        report[month].totalSales += parseFloat(sale.totalAmount);
        report[month].totalItems += sale.totalItems;
        report[month].count += 1;
      });
    }

    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    next(error);
  }
};

export const getInventoryReport = async (req, res, next) => {
  try {
    const { category } = req.query;

    const whereCondition = {};
    if (category) whereCondition.category = category;

    const medicines = await Medicine.findAll({ where: whereCondition });

    const report = {
      totalMedicines: medicines.length,
      totalValue: 0,
      lowStockCount: 0,
      expiringCount: 0,
      expiredCount: 0,
      medicines: []
    };

    const today = new Date();

    medicines.forEach(med => {
      report.totalValue += med.quantityInStock * med.purchasePrice;

      if (med.quantityInStock <= med.reorderLevel) {
        report.lowStockCount++;
      }

      if (med.expiryDate < today) {
        report.expiredCount++;
      } else if (med.expiryDate <= new Date(today.getTime() + 60 * 24 * 60 * 60 * 1000)) {
        report.expiringCount++;
      }

      report.medicines.push({
        id: med.id,
        name: med.name,
        stock: med.quantityInStock,
        reorderLevel: med.reorderLevel,
        expiryDate: med.expiryDate,
        status: med.expiryDate < today ? 'expired' : med.quantityInStock <= med.reorderLevel ? 'low-stock' : 'ok'
      });
    });

    res.json({
      success: true,
      data: report
    });
  } catch (error) {
    next(error);
  }
};

export const getCustomerDueReport = async (req, res, next) => {
  try {
    const customers = await Customer.findAll({
      where: { totalDue: { [Op.gt]: 0 } },
      order: [['total_due', 'DESC']]
    });

    const totalOutstanding = customers.reduce((sum, c) => sum + parseFloat(c.totalDue), 0);

    res.json({
      success: true,
      data: {
        customers,
        totalOutstanding,
        count: customers.length
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getProfitReport = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;

    const whereCondition = {};
    if (startDate && endDate) {
      whereCondition.saleDate = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const sales = await Sale.findAll({
      where: whereCondition,
      include: [{ model: SaleItem }]
    });

    let totalRevenue = 0;
    let totalCost = 0;

    for (const sale of sales) {
      totalRevenue += parseFloat(sale.totalAmount);

      for (const item of sale.SaleItems) {
        const medicine = await Medicine.findByPk(item.medicineId);
        totalCost += medicine.purchasePrice * item.quantity;
      }
    }

    const profit = totalRevenue - totalCost;
    const profitMargin = totalRevenue > 0 ? (profit / totalRevenue * 100).toFixed(2) : 0;

    res.json({
      success: true,
      data: {
        totalRevenue,
        totalCost,
        profit,
        profitMargin
      }
    });
  } catch (error) {
    next(error);
  }
};
