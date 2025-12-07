import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema(
  {
    customerId: {
      type: String,
      unique: true,
      required: true,
      default: () => `CUST${Math.floor(Math.random() * 100000)}`
    },
    customerName: {
      type: String,
      required: true,
      trim: true
    },
    phoneNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      sparse: true
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other'],
      required: true
    },
    age: {
      type: Number,
      required: true,
      min: 18,
      max: 120
    },
    customerRegion: {
      type: String,
      required: true
    },
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String
    },
    customerType: {
      type: String,
      enum: ['Regular', 'Premium', 'VIP'],
      default: 'Regular'
    },
    joinDate: {
      type: Date,
      default: Date.now
    },
    totalPurchases: {
      type: Number,
      default: 0
    },
    totalSpent: {
      type: Number,
      default: 0,
      min: 0
    },
    isActive: {
      type: Boolean,
      default: true
    },
    preferredPaymentMethod: {
      type: String,
      enum: ['Cash', 'Credit Card', 'UPI', 'Net Banking']
    },
    notes: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

customerSchema.index({ phoneNumber: 1 });
customerSchema.index({ email: 1 });
customerSchema.index({ customerRegion: 1 });

const Customer = mongoose.model('Customer', customerSchema);

export default Customer;
