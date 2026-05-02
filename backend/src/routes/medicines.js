import express from 'express';
import {
  addMedicine,
  getAllMedicines,
  getMedicineById,
  updateMedicine,
  getLowStockMedicines,
  getExpiringMedicines
} from '../controllers/medicineController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, getAllMedicines);
router.get('/low-stock', authenticate, getLowStockMedicines);
router.get('/expiring', authenticate, getExpiringMedicines);
router.get('/:id', authenticate, getMedicineById);
router.post('/', authenticate, authorize(['admin']), addMedicine);
router.put('/:id', authenticate, authorize(['admin']), updateMedicine);

export default router;
