import express from 'express';
import {
  createPurchase,
  getPurchases,
  getPurchaseById,
  updatePurchasePayment
} from '../controllers/purchaseController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, getPurchases);
router.get('/:id', authenticate, getPurchaseById);
router.post('/', authenticate, authorize(['admin']), createPurchase);
router.post('/:id/payment', authenticate, authorize(['admin']), updatePurchasePayment);

export default router;
