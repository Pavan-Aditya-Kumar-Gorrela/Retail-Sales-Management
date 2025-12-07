import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    productId: {
      type: String,
      unique: true,
      required: true,
      default: () => `PROD${Math.floor(Math.random() * 100000)}`
    },
    productName: {
      type: String,
      required: true,
      trim: true
    },
    productCategory: {
      type: String,
      required: true
    },
    description: {
      type: String,
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    costPrice: {
      type: Number,
      min: 0
    },
    stockQuantity: {
      type: Number,
      default: 0,
      min: 0
    },
    reorderLevel: {
      type: Number,
      default: 10
    },
    tags: [{
      type: String
    }],
    manufacturer: {
      type: String,
      trim: true
    },
    barcode: {
      type: String,
      unique: true,
      sparse: true
    },
    sku: {
      type: String,
      unique: true,
      required: true
    },
    isActive: {
      type: Boolean,
      default: true
    },
    weight: {
      type: Number
    },
    dimensions: {
      length: Number,
      width: Number,
      height: Number
    },
    totalSales: {
      type: Number,
      default: 0
    },
    totalRevenue: {
      type: Number,
      default: 0,
      min: 0
    },
    lastRestockDate: {
      type: Date
    },
    supplierId: {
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

productSchema.index({ productCategory: 1 });
productSchema.index({ sku: 1 });
productSchema.index({ barcode: 1 });

const Product = mongoose.model('Product', productSchema);

export default Product;
