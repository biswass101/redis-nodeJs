import mongoose, { Mongoose } from 'mongoose';

export const connectDB = async (): Promise<void> => {
    try {
        await mongoose.connect('mongodb://localhost:27017/redis_learning');
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        throw error;
    }
}