import { NextApiRequest, NextApiResponse } from 'next';
import { connectDB, getConnection } from '../../../../lib/db';
import mongoose, { Model } from 'mongoose';

interface Service {
  _id: mongoose.Types.ObjectId;
  name: string;
  description?: string;
  createdAt: Date;
}

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: false },
  createdAt: { type: Date, default: Date.now },
}, { collection: 'services' });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ message: `Method ${req.method} not allowed` });
  }

  try {
    console.log('Starting totalServices handler...');
    // Connect to the adminDB database
    console.log('Initiating connection to adminDB...');
    await connectDB('adminDB');
    const connection = getConnection('adminDB');
    console.log('Connection to adminDB established successfully.');

    const ServiceModel = connection.model<Service>('Service', serviceSchema, 'services');
    
    console.log('Querying services collection...');
    const totalServices = await ServiceModel.countDocuments();
    console.log(`Retrieved ${totalServices} services from the collection.`);

    res.status(200).json({ total: totalServices });
  } catch (error: any) {
    console.error('Error in totalServices handler:', {
      message: error.message,
      code: error.code,
      syscall: error.syscall,
      hostname: error.hostname,
      stack: error.stack,
    });
    res.status(500).json({ 
      message: 'Error fetching total services', 
      error: error.message || 'Internal Server Error' 
    });
  }
}