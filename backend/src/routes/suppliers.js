import express from 'express';
import {
  addSupplier,
  getAllSuppliers,
  getSupplierById,
  updateSupplier,
  deleteSupplier
} from '../controllers/supplierController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, getAllSuppliers);
router.get('/:id', authenticate, getSupplierById);
router.post('/', authenticate, authorize(['admin']), addSupplier);
router.put('/:id', authenticate, authorize(['admin']), updateSupplier);
router.delete('/:id', authenticate, authorize(['admin']), deleteSupplier);

export default router;
