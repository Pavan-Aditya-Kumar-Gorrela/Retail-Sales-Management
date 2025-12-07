import mongoose from 'mongoose';

const saleSchema = new mongoose.Schema(
  {
    transactionId: {
      type: String,
      unique: true,
      required: true,
      default: () => `TXN-${Date.now()}`
    },
    // Keep original reference fields optional; CSV contains external IDs (e.g. CUST-12345)
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer'
    },
    externalCustomerId: {
      type: String
    },
    customerName: {
      type: String,
      required: true
    },
    phoneNumber: {
      type: String,
      required: true
    },
    // CSV may contain inconsistent gender labels; keep as free text
    gender: {
      type: String
    },
    age: {
      type: Number
    },
    customerRegion: {
      type: String
    },
    // CSV uses types like New, Returning, Loyal — allow free text
    customerType: {
      type: String
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product'
    },
    externalProductId: {
      type: String
    },
    productName: {
      type: String,
      required: true
    },
    brand: {
      type: String
    },
    productCategory: {
      type: String
    },
    tags: [{
      type: String
    }],
    quantity: {
      type: Number,
      required: true,
      min: 1
    },
    pricePerUnit: {
      type: Number,
      min: 0
    },
    discountPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    totalAmount: {
      type: Number,
      min: 0
    },
    finalAmount: {
      type: Number,
      min: 0
    },
    date: {
      type: Date,
      default: Date.now
    },
    paymentMethod: {
      type: String
    },
    orderStatus: {
      type: String
    },
    deliveryType: {
      type: String
    },
    storeId: {
      type: String
    },
    storeLocation: {
      type: String
    },
    employeeId: {
      type: String
    },
    employeeName: {
      type: String
    },
    notes: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

// Index for common queries
saleSchema.index({ date: -1 });
saleSchema.index({ customerId: 1 });
saleSchema.index({ productId: 1 });
saleSchema.index({ customerRegion: 1 });
saleSchema.index({ orderStatus: 1 });

const Sale = mongoose.model('Sale', saleSchema);

export default Sale;
