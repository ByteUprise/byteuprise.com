import { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '../../../../lib/db';
import mongoose, { Model, Connection } from 'mongoose';


interface Resource {
  _id: mongoose.Types.ObjectId;
  title: string;
  fileUrl: string;
  uploadedAt: Date;
}

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  fileUrl: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now },
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const connection = await connectDB(process.env.MONGODB_URI_ADMIN || '', 'test');
    const ResourceModel = connection.model<Resource>('Resource', resourceSchema);
    const totalResources = await ResourceModel.countDocuments();
    res.status(200).json({ total: totalResources });
  } catch (error) {
    console.error('Error in handler:', error);
    res.status(500).json({ message: 'Error fetching total resources', error });
  }
}