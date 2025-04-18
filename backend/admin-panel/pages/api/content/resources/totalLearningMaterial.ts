import { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '../../../../lib/db';
import mongoose, { Model } from 'mongoose';

interface LearningMaterial {
  _id: mongoose.Types.ObjectId;
  title: string;
  format: string;
}

const learningMaterialSchema = new mongoose.Schema({
  title: { type: String, required: true },
  format: { type: String, required: true },
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Connect to the "admin-backend" database, targeting the "test" collection
    const connection = await connectDB(process.env.MONGODB_URI_ADMIN || '', 'test');
    // Explicitly map the model to the "learning-materials" collection within "test"
    const LearningMaterialModel = connection.model<LearningMaterial>('LearningMaterial', learningMaterialSchema, 'learning-materials');
    const totalLearningMaterials = await LearningMaterialModel.countDocuments({});
    res.status(200).json({ total: totalLearningMaterials });
  } catch (error) {
    console.error('Error fetching total learning materials:', error);
    res.status(500).json({ message: 'Error fetching total learning materials', error });
  }
}

