import Sale from '../models/Sale.js';
import Customer from '../models/Customer.js';
import Product from '../models/Product.js';

// Get sales summary
export const getSalesSummary = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const filter = {};
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    const summary = await Sale.aggregate([
      { $match: filter },
      {
        $group: {
          _id: null,
          totalSales: { $sum: 1 },
          totalRevenue: { $sum: '$finalAmount' },
          totalDiscount: { $sum: { $subtract: ['$totalAmount', '$finalAmount'] } },
          totalQuantity: { $sum: '$quantity' },
          averageOrderValue: { $avg: '$finalAmount' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: summary[0] || {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching sales summary',
      error: error.message
    });
  }
};

// Get sales trends
export const getSalesTrends = async (req, res) => {
  try {
    const { period = 'daily', startDate, endDate } = req.query;

    const filter = {};
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    let groupFormat;
    switch (period) {
      case 'weekly':
        groupFormat = {
          year: { $year: '$date' },
          week: { $week: '$date' }
        };
        break;
      case 'monthly':
        groupFormat = {
          year: { $year: '$date' },
          month: { $month: '$date' }
        };
        break;
      case 'daily':
      default:
        groupFormat = {
          year: { $year: '$date' },
          month: { $month: '$date' },
          day: { $dayOfMonth: '$date' }
        };
    }

    const trends = await Sale.aggregate([
      { $match: filter },
      {
        $group: {
          _id: groupFormat,
          totalSales: { $sum: 1 },
          totalRevenue: { $sum: '$finalAmount' },
          averageOrderValue: { $avg: '$finalAmount' }
        }
      },
      { $sort: { '_id': 1 } }
    ]);

    res.status(200).json({
      success: true,
      data: trends
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching sales trends',
      error: error.message
    });
  }
};

// Get top products
export const getTopProducts = async (req, res) => {
  try {
    const { limit = 10, metric = 'revenue' } = req.query;

    const limitNum = Math.max(1, Math.min(50, parseInt(limit)));

    let sortField = metric === 'quantity' ? 'totalQuantity' : 'totalRevenue';

    const topProducts = await Sale.aggregate([
      {
        $group: {
          _id: '$productId',
          productName: { $first: '$productName' },
          productCategory: { $first: '$productCategory' },
          totalQuantity: { $sum: '$quantity' },
          totalRevenue: { $sum: '$finalAmount' },
          averagePrice: { $avg: '$pricePerUnit' },
          salesCount: { $sum: 1 }
        }
      },
      { $sort: { [sortField]: -1 } },
      { $limit: limitNum }
    ]);

    res.status(200).json({
      success: true,
      data: topProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching top products',
      error: error.message
    });
  }
};

// Get regional sales analysis
export const getRegionalSales = async (req, res) => {
  try {
    const regionalSales = await Sale.aggregate([
      {
        $group: {
          _id: '$customerRegion',
          totalSales: { $sum: 1 },
          totalRevenue: { $sum: '$finalAmount' },
          totalQuantity: { $sum: '$quantity' },
          averageOrderValue: { $avg: '$finalAmount' },
          uniqueCustomers: { $addToSet: '$customerId' }
        }
      },
      {
        $project: {
          _id: 1,
          totalSales: 1,
          totalRevenue: 1,
          totalQuantity: 1,
          averageOrderValue: 1,
          uniqueCustomerCount: { $size: '$uniqueCustomers' }
        }
      },
      { $sort: { totalRevenue: -1 } }
    ]);

    res.status(200).json({
      success: true,
      data: regionalSales
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching regional sales',
      error: error.message
    });
  }
};

// Get category performance
export const getCategoryPerformance = async (req, res) => {
  try {
    const categoryPerformance = await Sale.aggregate([
      {
        $group: {
          _id: '$productCategory',
          totalSales: { $sum: 1 },
          totalRevenue: { $sum: '$finalAmount' },
          totalQuantity: { $sum: '$quantity' },
          averageDiscount: { $avg: '$discountPercentage' },
          averageOrderValue: { $avg: '$finalAmount' }
        }
      },
      { $sort: { totalRevenue: -1 } }
    ]);

    res.status(200).json({
      success: true,
      data: categoryPerformance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching category performance',
      error: error.message
    });
  }
};

// Get payment method analysis
export const getPaymentMethodAnalysis = async (req, res) => {
  try {
    const paymentAnalysis = await Sale.aggregate([
      {
        $group: {
          _id: '$paymentMethod',
          totalTransactions: { $sum: 1 },
          totalAmount: { $sum: '$finalAmount' },
          averageAmount: { $avg: '$finalAmount' },
          percentageOfTotal: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 1,
          totalTransactions: 1,
          totalAmount: 1,
          averageAmount: 1,
          percentageOfTotal: { $multiply: [{ $divide: ['$totalTransactions', 100] }, 100] }
        }
      },
      { $sort: { totalTransactions: -1 } }
    ]);

    res.status(200).json({
      success: true,
      data: paymentAnalysis
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching payment method analysis',
      error: error.message
    });
  }
};

// Get customer segmentation analysis
export const getCustomerSegmentation = async (req, res) => {
  try {
    const segmentation = await Customer.aggregate([
      {
        $group: {
          _id: '$customerType',
          totalCustomers: { $sum: 1 },
          totalSpent: { $sum: '$totalSpent' },
          averageSpent: { $avg: '$totalSpent' },
          totalPurchases: { $sum: '$totalPurchases' }
        }
      },
      { $sort: { totalSpent: -1 } }
    ]);

    res.status(200).json({
      success: true,
      data: segmentation
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching customer segmentation',
      error: error.message
    });
  }
};

// Get gender analysis
export const getGenderAnalysis = async (req, res) => {
  try {
    const genderAnalysis = await Sale.aggregate([
      {
        $group: {
          _id: '$gender',
          totalSales: { $sum: 1 },
          totalRevenue: { $sum: '$finalAmount' },
          averageAge: { $avg: '$age' },
          averageOrderValue: { $avg: '$finalAmount' }
        }
      },
      { $sort: { totalRevenue: -1 } }
    ]);

    res.status(200).json({
      success: true,
      data: genderAnalysis
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching gender analysis',
      error: error.message
    });
  }
};

// Get order status distribution
export const getOrderStatusDistribution = async (req, res) => {
  try {
    const distribution = await Sale.aggregate([
      {
        $group: {
          _id: '$orderStatus',
          count: { $sum: 1 },
          totalAmount: { $sum: '$finalAmount' },
          percentage: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 1,
          count: 1,
          totalAmount: 1,
          percentage: { $multiply: [{ $divide: ['$count', 100] }, 100] }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: distribution
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching order status distribution',
      error: error.message
    });
  }
};
