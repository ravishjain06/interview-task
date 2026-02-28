import mongoose from 'mongoose';

const connectToMongoDb = async (): Promise<void> => {
  const mongoDbURI = process.env.MONGO_URI;

  if (!mongoDbURI) {
    throw new Error('MONGO_URI not found');
  }

  try {
    await mongoose.connect(mongoDbURI);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  }
};

export default connectToMongoDb;
