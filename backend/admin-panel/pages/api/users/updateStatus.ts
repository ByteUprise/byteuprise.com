import type { NextApiRequest, NextApiResponse } from 'next';
import mongoose from 'mongoose';
import connectDB from '../../../lib/db';

const internshipApplicationSchema = new mongoose.Schema({
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected'], 
    default: 'pending' 
  },
}, { collection: 'internshipapplications' });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'PUT') {
    res.setHeader('Allow', ['PUT']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const { id, status } = req.body;

  if (!id || !status || !['pending', 'approved', 'rejected'].includes(status)) {
    return res.status(400).json({ error: 'Invalid id or status' });
  }

  try {
    const connection = await connectDB(process.env.MONGODB_URI_ADMIN || '', 'admin-backend');
    const InternshipApplication = connection.model('InternshipApplication', internshipApplicationSchema);

    const updatedApplication = await InternshipApplication.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).lean();

    if (!updatedApplication) {
      return res.status(404).json({ error: 'Application not found' });
    }

    return res.status(200).json(updatedApplication);
  } catch (error) {
    console.error('API error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}