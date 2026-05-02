import express from 'express';
import {
  addCustomer,
  getAllCustomers,
  getCustomerById,
  updateCustomer,
  getCustomersByDue,
  getCustomerPurchaseHistory
} from '../controllers/customerController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, getAllCustomers);
router.get('/due/list', authenticate, getCustomersByDue);
router.get('/:id', authenticate, getCustomerById);
router.get('/:id/history', authenticate, getCustomerPurchaseHistory);
router.post('/', authenticate, authorize(['admin']), addCustomer);
router.put('/:id', authenticate, authorize(['admin']), updateCustomer);

export default router;
