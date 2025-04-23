import { NextApiRequest, NextApiResponse } from 'next';
import { connectDB, getConnection } from '../../../../lib/db';
import mongoose, { Model } from 'mongoose';

interface Webinar {
  _id: mongoose.Types.ObjectId;
  title: string;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  description?: string;
}

const webinarSchema = new mongoose.Schema({
  title: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  isActive: { type: Boolean, default: false },
  description: { type: String, required: false },
}, { collection: 'webinars' });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ message: `Method ${req.method} not allowed` });
  }

  try {
    console.log('Starting activeWebinars handler...');
    // Connect to the adminDB database
    console.log('Initiating connection to adminDB...');
    await connectDB('adminDB');
    const connection = getConnection('adminDB');
    console.log('Connection to adminDB established successfully.');

    const WebinarModel = connection.model<Webinar>('Webinar', webinarSchema, 'webinars');
    
    console.log('Querying active webinars in the webinars collection...');
    const currentDate = new Date();
    const activeWebinars = await WebinarModel.countDocuments({
      endDate: { $gte: currentDate },
      isActive: true,
    });
    console.log(`Retrieved ${activeWebinars} active webinars from the collection.`);

    res.status(200).json({ total: activeWebinars });
  } catch (error: any) {
    console.error('Error in activeWebinars handler:', {
      message: error.message,
      code: error.code,
      syscall: error.syscall,
      hostname: error.hostname,
      stack: error.stack,
    });
    res.status(500).json({ 
      message: 'Error fetching active webinars', 
      error: error.message || 'Internal Server Error' 
    });
  }
}