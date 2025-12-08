import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
export const connectDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || "mongodb+srv://pavanadityakumarg2004:22B91A5438@cluster0.pl0me.mongodb.net/retail?retryWrites=true&w=majority&appName=Cluster0";
    
    await mongoose.connect(mongoUri);
    
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

export const disconnectDatabase = async () => {
  try {
    await mongoose.disconnect();
    console.log('MongoDB disconnected');
  } catch (error) {
    console.error('Error disconnecting from MongoDB:', error.message);
  }
};
