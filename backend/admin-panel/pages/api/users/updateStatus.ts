import type { NextApiRequest, NextApiResponse } from 'next';
import mongoose from 'mongoose';
import connectDB from '../../../lib/db';

const internshipApplicationSchema = new mongoose.Schema({
  internshipId: { type: mongoose.Schema.Types.ObjectId, required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  qualification: { type: String, required: true }, 
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected','under-review'], 
    default: 'pending' 
  }, 
  appliedAt: { type: Date, default: Date.now },
}, { collection: 'internshipapplications' });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'PUT') {
    res.setHeader('Allow', ['PUT']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const { id, status } = req.body;

<<<<<<< HEAD
  if (!id || !status || !['pending', 'approved', 'rejected','under-review'].includes(status)) {
    return res.status(400).json({ error: 'Invalid id or status' });
=======
  if (!id || !status) {
    return res.status(400).json({ error: 'Both id and status are required' });
  }

  if (!['pending', 'approved', 'rejected'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status value' });
>>>>>>> 46dacd89376b741e29818769e1866a450458a98c
  }

  try {
    const connection = await connectDB(process.env.MONGODB_URI_USER || '', 'userDashboard');
    const InternshipApplication = connection.model('InternshipApplication', internshipApplicationSchema);

    const updatedApp = await InternshipApplication.findByIdAndUpdate(
      id,
      { status, updatedAt: new Date() },
      { new: true }
    ).lean();

    if (!updatedApp) {
      return res.status(404).json({ error: 'Application not found' });
    }

    return res.status(200).json({
      message: 'Status updated successfully',
      data: updatedApp,
    });
  } catch (error) {
    console.error('Update error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
