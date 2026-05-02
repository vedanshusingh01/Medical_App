import express from 'express';
import {
  recordPayment,
  getPayments,
  getPaymentsByType
} from '../controllers/paymentController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, getPayments);
router.get('/:type', authenticate, getPaymentsByType);
router.post('/', authenticate, authorize(['admin']), recordPayment);

export default router;
