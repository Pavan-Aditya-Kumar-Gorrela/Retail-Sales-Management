import express from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductStats,
  getLowStockProducts
} from '../controllers/productsController.js';

const router = express.Router();

// Product routes
router.get('/', getAllProducts);
router.get('/stats', getProductStats);
router.get('/low-stock', getLowStockProducts);
router.post('/', createProduct);
router.get('/:id', getProductById);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

export default router;
