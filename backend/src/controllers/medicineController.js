import Medicine from '../models/Medicine.js';
import StockHistory from '../models/StockHistory.js';
import { AppError } from '../middleware/errorHandler.js';
import { Op } from 'sequelize';

export const addMedicine = async (req, res, next) => {
  try {
    const {
      name,
      saltComposition,
      manufacturer,
      batchNumber,
      expiryDate,
      purchasePrice,
      sellingPrice,
      quantityInStock,
      reorderLevel,
      unit,
      category,
      notes
    } = req.body;

    const medicine = await Medicine.create({
      name,
      saltComposition,
      manufacturer,
      batchNumber,
      expiryDate,
      purchasePrice,
      sellingPrice,
      quantityInStock: quantityInStock || 0,
      reorderLevel: reorderLevel || 10,
      unit: unit || 'pieces',
      category,
      notes
    });

    res.status(201).json({
      success: true,
      message: 'Medicine added successfully',
      data: medicine
    });
  } catch (error) {
    next(error);
  }
};

export const getAllMedicines = async (req, res, next) => {
  try {
    const { search, expiryFilter, stockFilter } = req.query;
    const whereCondition = {};

    if (search) {
      whereCondition[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { saltComposition: { [Op.iLike]: `%${search}%` } }
      ];
    }

    if (expiryFilter === 'expired') {
      whereCondition.expiryDate = { [Op.lt]: new Date() };
    } else if (expiryFilter === 'expiringSoon') {
      const sixtyDaysFromNow = new Date();
      sixtyDaysFromNow.setDate(sixtyDaysFromNow.getDate() + 60);
      whereCondition.expiryDate = {
        [Op.between]: [new Date(), sixtyDaysFromNow]
      };
    }

    if (stockFilter === 'lowStock') {
      whereCondition[Op.where] = sequelize.where(
        sequelize.col('quantity_in_stock'),
        Op.lte,
        sequelize.col('reorder_level')
      );
    }

    const medicines = await Medicine.findAll({ where: whereCondition });

    res.json({
      success: true,
      data: medicines
    });
  } catch (error) {
    next(error);
  }
};

export const getMedicineById = async (req, res, next) => {
  try {
    const medicine = await Medicine.findByPk(req.params.id);

    if (!medicine) {
      throw new AppError('Medicine not found', 404);
    }

    res.json({
      success: true,
      data: medicine
    });
  } catch (error) {
    next(error);
  }
};

export const updateMedicine = async (req, res, next) => {
  try {
    const medicine = await Medicine.findByPk(req.params.id);

    if (!medicine) {
      throw new AppError('Medicine not found', 404);
    }

    await medicine.update(req.body);

    res.json({
      success: true,
      message: 'Medicine updated successfully',
      data: medicine
    });
  } catch (error) {
    next(error);
  }
};

export const getLowStockMedicines = async (req, res, next) => {
  try {
    const medicines = await Medicine.findAll({
      where: sequelize.where(
        sequelize.col('quantity_in_stock'),
        Op.lte,
        sequelize.col('reorder_level')
      )
    });

    res.json({
      success: true,
      data: medicines
    });
  } catch (error) {
    next(error);
  }
};

export const getExpiringMedicines = async (req, res, next) => {
  try {
    const daysUntilExpiry = req.query.days || 30;
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + parseInt(daysUntilExpiry));

    const medicines = await Medicine.findAll({
      where: {
        expiryDate: {
          [Op.between]: [new Date(), expiryDate]
        }
      },
      order: [['expiryDate', 'ASC']]
    });

    res.json({
      success: true,
      data: medicines
    });
  } catch (error) {
    next(error);
  }
};
