import { NextApiRequest, NextApiResponse } from 'next';
import { connectDB, getConnection } from '../../../../lib/db';
import mongoose, { Model } from 'mongoose';

interface Resource {
  _id: mongoose.Types.ObjectId;
  title: string;
  fileUrl: string;
  description?: string;
  uploadedAt: Date;
}

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  fileUrl: { type: String, required: true },
  description: { type: String, required: false },
  uploadedAt: { type: Date, default: Date.now },
}, { collection: 'resources' });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ message: `Method ${req.method} not allowed` });
  }

  try {
    console.log('Starting totalResources handler...');
    // Connect to the adminDB database
    console.log('Initiating connection to adminDB...');
    await connectDB('adminDB');
    const connection = getConnection('adminDB');
    console.log('Connection to adminDB established successfully.');

    const ResourceModel = connection.model<Resource>('Resource', resourceSchema, 'resources');
    
    console.log('Querying resources collection...');
    const totalResources = await ResourceModel.countDocuments();
    console.log(`Retrieved ${totalResources} resources from the collection.`);

    res.status(200).json({ total: totalResources });
  } catch (error: any) {
    console.error('Error in totalResources handler:', {
      message: error.message,
      code: error.code,
      syscall: error.syscall,
      hostname: error.hostname,
      stack: error.stack,
    });
    res.status(500).json({ 
      message: 'Error fetching total resources', 
      error: error.message || 'Internal Server Error' 
    });
  }
}