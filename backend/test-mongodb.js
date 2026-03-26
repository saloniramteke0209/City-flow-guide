import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const testConnection = async () => {
  try {
    console.log('🔌 Testing MongoDB connection...');
    console.log('📍 URI:', process.env.URI ? 'Set' : 'NOT SET');
    
    if (!process.env.URI) {
      console.error('❌ MongoDB URI not found in .env file');
      console.log('💡 Create .env file with: URI=mongodb://localhost:27017/traffic_management');
      return;
    }
    
    await mongoose.connect(process.env.URI);
    console.log('✅ MongoDB connected successfully');
    
    await mongoose.disconnect();
    console.log('✅ MongoDB disconnected');
    
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    console.log('💡 Make sure MongoDB is running:');
    console.log('   - Windows: net start MongoDB');
    console.log('   - Or start MongoDB Compass/Community Server');
  }
};

testConnection();
