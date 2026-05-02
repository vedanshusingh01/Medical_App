import Customer from '../models/Customer.js';
import Sale from '../models/Sale.js';
import { AppError } from '../middleware/errorHandler.js';
import { Op } from 'sequelize';

export const addCustomer = async (req, res, next) => {
  try {
    const { firstName, lastName, phone, email, address, city, state, zipCode, diseaseDiagnosis, notes } = req.body;

    const customer = await Customer.create({
      firstName,
      lastName,
      phone,
      email,
      address,
      city,
      state,
      zipCode,
      diseaseDiagnosis,
      notes
    });

    res.status(201).json({
      success: true,
      message: 'Customer added successfully',
      data: customer
    });
  } catch (error) {
    next(error);
  }
};

export const getAllCustomers = async (req, res, next) => {
  try {
    const { search, hasDues, isActive } = req.query;
    const whereCondition = {};

    if (search) {
      whereCondition[Op.or] = [
        { firstName: { [Op.iLike]: `%${search}%` } },
        { lastName: { [Op.iLike]: `%${search}%` } },
        { phone: { [Op.iLike]: `%${search}%` } }
      ];
    }

    if (hasDues === 'true') {
      whereCondition.totalDue = { [Op.gt]: 0 };
    }

    if (isActive !== undefined) {
      whereCondition.isActive = isActive === 'true';
    }

    const customers = await Customer.findAll({ 
      where: whereCondition,
      order: [['created_at', 'DESC']]
    });

    res.json({
      success: true,
      data: customers
    });
  } catch (error) {
    next(error);
  }
};

export const getCustomerById = async (req, res, next) => {
  try {
    const customer = await Customer.findByPk(req.params.id, {
      include: [{ model: Sale }]
    });

    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    res.json({
      success: true,
      data: customer
    });
  } catch (error) {
    next(error);
  }
};

export const updateCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.findByPk(req.params.id);

    if (!customer) {
      throw new AppError('Customer not found', 404);
    }

    await customer.update(req.body);

    res.json({
      success: true,
      message: 'Customer updated successfully',
      data: customer
    });
  } catch (error) {
    next(error);
  }
};

export const getCustomersByDue = async (req, res, next) => {
  try {
    const customers = await Customer.findAll({
      where: {
        totalDue: { [Op.gt]: 0 },
        isActive: true
      },
      order: [['total_due', 'DESC']]
    });

    const totalOutstanding = customers.reduce((sum, c) => sum + parseFloat(c.totalDue), 0);

    res.json({
      success: true,
      data: customers,
      totalOutstanding
    });
  } catch (error) {
    next(error);
  }
};

export const getCustomerPurchaseHistory = async (req, res, next) => {
  try {
    const customerId = req.params.id;

    const sales = await Sale.findAll({
      where: { customerId },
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
