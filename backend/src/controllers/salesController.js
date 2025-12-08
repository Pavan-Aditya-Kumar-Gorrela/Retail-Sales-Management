import Sale from '../models/Sale.js';
import { validateSaleData } from '../utils/validation.js';

// Get all sales with filters, sorting, and pagination
export const getAllSales = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      sortBy = 'date',
      sortOrder = 'desc',
      customerRegion,
      gender,
      ageRange,
      productCategory,
      paymentMethod,
      orderStatus,
      tags,
      searchTerm,
      startDate,
      endDate
    } = req.query;

    // Build filter object
    const filter = {};

    if (customerRegion) filter.customerRegion = { $in: Array.isArray(customerRegion) ? customerRegion : [customerRegion] };
    if (gender) filter.gender = { $in: Array.isArray(gender) ? gender : [gender] };
    if (productCategory) filter.productCategory = { $in: Array.isArray(productCategory) ? productCategory : [productCategory] };
    if (paymentMethod) filter.paymentMethod = { $in: Array.isArray(paymentMethod) ? paymentMethod : [paymentMethod] };
    if (orderStatus) filter.orderStatus = { $in: Array.isArray(orderStatus) ? orderStatus : [orderStatus] };
    if (tags) filter.tags = { $in: Array.isArray(tags) ? tags : [tags] };

    // Age range filter - handles array of ranges, single range, or comma-separated string
    if (ageRange) {
      // Normalize to array of range strings (e.g. ['18-25','26-35'])
      const ranges = Array.isArray(ageRange)
        ? ageRange
        : String(ageRange).split(',').map(s => s.trim()).filter(Boolean);

      const ageConditions = [];
      for (const range of ranges) {
        const r = String(range).trim();

        // Open-ended like '46+' => age >= 46
        if (r.endsWith('+')) {
          const minStr = r.slice(0, -1).trim();
          const minAge = Number(minStr);
          if (Number.isNaN(minAge)) continue;
          ageConditions.push({ age: { $gte: minAge } });
          continue;
        }

        // Range like '18-25'
        if (r.includes('-')) {
          const parts = r.split('-').map(s => s.trim());
          if (parts.length < 2) continue;
          const minAge = Number(parts[0]);
          const maxAge = Number(parts[1]);
          if (Number.isNaN(minAge) || Number.isNaN(maxAge)) continue;
          ageConditions.push({ age: { $gte: minAge, $lte: maxAge } });
          continue;
        }

        // Single number (treat as exact age)
        const num = Number(r);
        if (!Number.isNaN(num)) {
          ageConditions.push({ age: { $gte: num, $lte: num } });
        }
      }

      if (ageConditions.length > 0) {
        filter.$or = filter.$or ? [...filter.$or, ...ageConditions] : ageConditions;
      }
    }

    // Date range filter
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    // Search term filter (search in customer name, product name, etc.)
    if (searchTerm) {
      const searchConditions = [
        { customerName: { $regex: searchTerm, $options: 'i' } },
        { productName: { $regex: searchTerm, $options: 'i' } },
        { transactionId: { $regex: searchTerm, $options: 'i' } }
      ];
      
      // Merge with existing $or conditions (age ranges)
      if (filter.$or && filter.$or.length > 0) {
        filter.$and = [
          { $or: filter.$or },
          { $or: searchConditions }
        ];
        delete filter.$or;
      } else {
        filter.$or = searchConditions;
      }
    }

    // Pagination
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.max(1, Math.min(100, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    // Sorting
    const sortObj = {};
    const validSortFields = ['date', 'finalAmount', 'quantity', 'customerName'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'date';
    sortObj[sortField] = sortOrder === 'asc' ? 1 : -1;

    // Execute query
    const [sales, total] = await Promise.all([
      Sale.find(filter)
        .sort(sortObj)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Sale.countDocuments(filter)
    ]);

    const totalPages = Math.ceil(total / limitNum);

    res.status(200).json({
      success: true,
      data: sales,
      pagination: {
        currentPage: pageNum,
        totalPages,
        totalRecords: total,
        recordsPerPage: limitNum
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching sales',
      error: error.message
    });
  }
};

// Get single sale by ID
export const getSaleById = async (req, res) => {
  try {
    const { id } = req.params;

    const sale = await Sale.findById(id)
      .populate('customerId', 'customerName email phoneNumber')
      .populate('productId', 'productName productCategory price');

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: 'Sale not found'
      });
    }

    res.status(200).json({
      success: true,
      data: sale
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching sale',
      error: error.message
    });
  }
};

// Create new sale
export const createSale = async (req, res) => {
  try {
    const { errors, isValid } = validateSaleData(req.body);

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors
      });
    }

    const {
      customerId,
      customerName,
      phoneNumber,
      gender,
      age,
      customerRegion,
      customerType,
      productId,
      productName,
      productCategory,
      quantity,
      pricePerUnit,
      discountPercentage,
      paymentMethod,
      orderStatus,
      storeLocation
    } = req.body;

    // Calculate amounts
    const totalAmount = quantity * pricePerUnit;
    const discountAmount = totalAmount * (discountPercentage / 100);
    const finalAmount = totalAmount - discountAmount;

    const sale = new Sale({
      customerId,
      customerName,
      phoneNumber,
      gender,
      age,
      customerRegion,
      customerType,
      productId,
      productName,
      productCategory,
      quantity,
      pricePerUnit,
      discountPercentage,
      totalAmount,
      finalAmount,
      paymentMethod,
      orderStatus,
      storeLocation
    });

    const newSale = await sale.save();

    res.status(201).json({
      success: true,
      message: 'Sale created successfully',
      data: newSale
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating sale',
      error: error.message
    });
  }
};

// Update sale
export const updateSale = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Recalculate amounts if quantity or prices change
    if (updateData.quantity || updateData.pricePerUnit || updateData.discountPercentage) {
      const sale = await Sale.findById(id);
      const quantity = updateData.quantity || sale.quantity;
      const pricePerUnit = updateData.pricePerUnit || sale.pricePerUnit;
      const discountPercentage = updateData.discountPercentage || sale.discountPercentage;

      updateData.totalAmount = quantity * pricePerUnit;
      updateData.finalAmount = updateData.totalAmount - (updateData.totalAmount * discountPercentage / 100);
    }

    const sale = await Sale.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: 'Sale not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Sale updated successfully',
      data: sale
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating sale',
      error: error.message
    });
  }
};

// Delete sale
export const deleteSale = async (req, res) => {
  try {
    const { id } = req.params;

    const sale = await Sale.findByIdAndDelete(id);

    if (!sale) {
      return res.status(404).json({
        success: false,
        message: 'Sale not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Sale deleted successfully',
      data: sale
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting sale',
      error: error.message
    });
  }
};

// Get sales summary statistics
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
          averageOrderValue: { $avg: '$finalAmount' },
          maxOrderValue: { $max: '$finalAmount' },
          minOrderValue: { $min: '$finalAmount' }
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
      message: 'Error fetching summary',
      error: error.message
    });
  }
};
