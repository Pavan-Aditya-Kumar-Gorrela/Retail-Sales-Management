import Customer from '../models/Customer.js';
import { validateCustomerData } from '../utils/validation.js';

// Get all customers
export const getAllCustomers = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      sortBy = 'joinDate',
      sortOrder = 'desc',
      region,
      customerType,
      isActive = true,
      searchTerm
    } = req.query;

    const filter = { isActive: isActive === 'true' };

    if (region) filter.customerRegion = region;
    if (customerType) filter.customerType = customerType;

    if (searchTerm) {
      filter.$or = [
        { customerName: { $regex: searchTerm, $options: 'i' } },
        { phoneNumber: { $regex: searchTerm, $options: 'i' } },
        { email: { $regex: searchTerm, $options: 'i' } }
      ];
    }

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.max(1, Math.min(100, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const sortObj = {};
    const validSortFields = ['joinDate', 'customerName', 'totalSpent', 'totalPurchases'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'joinDate';
    sortObj[sortField] = sortOrder === 'asc' ? 1 : -1;

    const [customers, total] = await Promise.all([
      Customer.find(filter)
        .sort(sortObj)
        .skip(skip)
        .limit(limitNum)
        .lean(),
      Customer.countDocuments(filter)
    ]);

    const totalPages = Math.ceil(total / limitNum);

    res.status(200).json({
      success: true,
      data: customers,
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
      message: 'Error fetching customers',
      error: error.message
    });
  }
};

// Get single customer by ID
export const getCustomerById = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findById(id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    res.status(200).json({
      success: true,
      data: customer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching customer',
      error: error.message
    });
  }
};

// Create new customer
export const createCustomer = async (req, res) => {
  try {
    const { errors, isValid } = validateCustomerData(req.body);

    if (!isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors
      });
    }

    // Check if customer with same phone number exists
    const existingCustomer = await Customer.findOne({ phoneNumber: req.body.phoneNumber });
    if (existingCustomer) {
      return res.status(400).json({
        success: false,
        message: 'Customer with this phone number already exists'
      });
    }

    const customer = new Customer(req.body);
    const newCustomer = await customer.save();

    res.status(201).json({
      success: true,
      message: 'Customer created successfully',
      data: newCustomer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating customer',
      error: error.message
    });
  }
};

// Update customer
export const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Customer updated successfully',
      data: customer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating customer',
      error: error.message
    });
  }
};

// Delete customer
export const deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findByIdAndDelete(id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Customer deleted successfully',
      data: customer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting customer',
      error: error.message
    });
  }
};

// Get customer statistics
export const getCustomerStats = async (req, res) => {
  try {
    const stats = await Customer.aggregate([
      {
        $group: {
          _id: null,
          totalCustomers: { $sum: 1 },
          regularCustomers: {
            $sum: { $cond: [{ $eq: ['$customerType', 'Regular'] }, 1, 0] }
          },
          premiumCustomers: {
            $sum: { $cond: [{ $eq: ['$customerType', 'Premium'] }, 1, 0] }
          },
          vipCustomers: {
            $sum: { $cond: [{ $eq: ['$customerType', 'VIP'] }, 1, 0] }
          },
          averageSpent: { $avg: '$totalSpent' },
          totalSpent: { $sum: '$totalSpent' }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: stats[0] || {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching customer stats',
      error: error.message
    });
  }
};
