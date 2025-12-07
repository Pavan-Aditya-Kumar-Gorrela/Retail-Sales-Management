import express from 'express';
import {
  getAllSales,
  getSaleById,
  createSale,
  updateSale,
  deleteSale,
  getSalesSummary
} from '../controllers/salesController.js';

const router = express.Router();

// Sales routes
router.get('/', getAllSales);
router.get('/summary', getSalesSummary);
router.post('/', createSale);
router.get('/:id', getSaleById);
router.put('/:id', updateSale);
router.delete('/:id', deleteSale);

export default router;
