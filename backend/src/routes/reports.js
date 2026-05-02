import express from 'express';
import {
  getDashboardStats,
  getSalesReport,
  getInventoryReport,
  getCustomerDueReport,
  getProfitReport
} from '../controllers/reportController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/dashboard', authenticate, getDashboardStats);
router.get('/sales', authenticate, authorize(['admin']), getSalesReport);
router.get('/inventory', authenticate, authorize(['admin']), getInventoryReport);
router.get('/customer-due', authenticate, authorize(['admin']), getCustomerDueReport);
router.get('/profit', authenticate, authorize(['admin']), getProfitReport);

export default router;
