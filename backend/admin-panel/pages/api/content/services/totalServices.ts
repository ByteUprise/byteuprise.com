import { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '../../../../lib/db';
import mongoose, { Model } from 'mongoose';

interface Service {
  _id: mongoose.Types.ObjectId;
  // Add other fields if needed
}


const serviceSchema = new mongoose.Schema({
  // Define minimal schema; extend as needed
  name: { type: String, required: false }, // Example field, adjust based on your data
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const connection = await connectDB(process.env.MONGODB_URI_ADMIN || '', 'test');
    const ServiceModel = connection.model<Service>('Service', serviceSchema);
    const totalServices = await ServiceModel.countDocuments({});
    res.status(200).json({ total: totalServices });
  } catch (error) {
    console.error('Error fetching total services:', error);
    res.status(500).json({ message: 'Error fetching total services', error });
  }
}