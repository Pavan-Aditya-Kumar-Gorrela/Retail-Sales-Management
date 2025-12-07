import express from 'express';
import {
  getSalesSummary,
  getSalesTrends,
  getTopProducts,
  getRegionalSales,
  getCategoryPerformance,
  getPaymentMethodAnalysis,
  getCustomerSegmentation,
  getGenderAnalysis,
  getOrderStatusDistribution
} from '../controllers/analyticsController.js';

const router = express.Router();

// Analytics routes
router.get('/summary', getSalesSummary);
router.get('/trends', getSalesTrends);
router.get('/top-products', getTopProducts);
router.get('/regional-sales', getRegionalSales);
router.get('/category-performance', getCategoryPerformance);
router.get('/payment-analysis', getPaymentMethodAnalysis);
router.get('/customer-segmentation', getCustomerSegmentation);
router.get('/gender-analysis', getGenderAnalysis);
router.get('/order-status', getOrderStatusDistribution);

export default router;
