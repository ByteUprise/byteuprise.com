import { NextApiRequest, NextApiResponse } from 'next';
import { connectDB, getConnection } from '../../../../lib/db';
import mongoose, { Model } from 'mongoose';

interface LearningMaterial {
  _id: mongoose.Types.ObjectId;
  title: string;
  format: string;
  description?: string;
  createdAt: Date;
}

const learningMaterialSchema = new mongoose.Schema({
  title: { type: String, required: true },
  format: { type: String, required: true },
  description: { type: String, required: false },
  createdAt: { type: Date, default: Date.now },
}, { collection: 'learning-materials' });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ message: `Method ${req.method} not allowed` });
  }

  try {
    console.log('Starting totalLearningMaterial handler...');
    // Connect to the adminDB database
    console.log('Initiating connection to adminDB...');
    await connectDB('adminDB');
    const connection = getConnection('adminDB');
    console.log('Connection to adminDB established successfully.');

    const LearningMaterialModel = connection.model<LearningMaterial>('LearningMaterial', learningMaterialSchema, 'learning-materials');
    
    console.log('Querying learning-materials collection...');
    const totalLearningMaterials = await LearningMaterialModel.countDocuments();
    console.log(`Retrieved ${totalLearningMaterials} learning materials from the collection.`);

    res.status(200).json({ total: totalLearningMaterials });
  } catch (error: any) {
    console.error('Error in totalLearningMaterial handler:', {
      message: error.message,
      code: error.code,
      syscall: error.syscall,
      hostname: error.hostname,
      stack: error.stack,
    });
    res.status(500).json({ 
      message: 'Error fetching total learning materials', 
      error: error.message || 'Internal Server Error' 
    });
  }
}