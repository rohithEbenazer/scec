import mongoose from 'mongoose';

export const connectDB = async (): Promise<void> => {
  try {
    const connString = process.env.MONGO_URI || 'mongodb://localhost:27017/doctorbloodtest';
    await mongoose.connect(connString);
    console.log(`[MongoDB] Connected to database: ${connString}`);
  } catch (error) {
    console.warn('[MongoDB Warning] Could not connect to local MongoDB. Operating in in-memory mode.', error);
  }
};
