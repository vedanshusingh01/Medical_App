import Supplier from '../models/Supplier.js';
import { AppError } from '../middleware/errorHandler.js';
import { Op } from 'sequelize';

export const addSupplier = async (req, res, next) => {
  try {
    const { name, phone, email, address, city, state, zipCode, contactPerson, paymentTerms } = req.body;

    const supplier = await Supplier.create({
      name,
      phone,
      email,
      address,
      city,
      state,
      zipCode,
      contactPerson,
      paymentTerms
    });

    res.status(201).json({
      success: true,
      message: 'Supplier added successfully',
      data: supplier
    });
  } catch (error) {
    next(error);
  }
};

export const getAllSuppliers = async (req, res, next) => {
  try {
    const { search, isActive } = req.query;
    const whereCondition = {};

    if (search) {
      whereCondition[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { phone: { [Op.iLike]: `%${search}%` } }
      ];
    }

    if (isActive !== undefined) {
      whereCondition.isActive = isActive === 'true';
    }

    const suppliers = await Supplier.findAll({ where: whereCondition });

    res.json({
      success: true,
      data: suppliers
    });
  } catch (error) {
    next(error);
  }
};

export const getSupplierById = async (req, res, next) => {
  try {
    const supplier = await Supplier.findByPk(req.params.id);

    if (!supplier) {
      throw new AppError('Supplier not found', 404);
    }

    res.json({
      success: true,
      data: supplier
    });
  } catch (error) {
    next(error);
  }
};

export const updateSupplier = async (req, res, next) => {
  try {
    const supplier = await Supplier.findByPk(req.params.id);

    if (!supplier) {
      throw new AppError('Supplier not found', 404);
    }

    await supplier.update(req.body);

    res.json({
      success: true,
      message: 'Supplier updated successfully',
      data: supplier
    });
  } catch (error) {
    next(error);
  }
};

export const deleteSupplier = async (req, res, next) => {
  try {
    const supplier = await Supplier.findByPk(req.params.id);

    if (!supplier) {
      throw new AppError('Supplier not found', 404);
    }

    await supplier.update({ isActive: false });

    res.json({
      success: true,
      message: 'Supplier deactivated successfully'
    });
  } catch (error) {
    next(error);
  }
};
