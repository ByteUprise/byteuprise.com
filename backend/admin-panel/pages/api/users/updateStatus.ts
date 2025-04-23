import type { NextApiRequest, NextApiResponse } from 'next';
import mongoose from 'mongoose';
import { connectDB, getConnection } from '../../../lib/db';

// Define the internship application schema
const internshipApplicationSchema = new mongoose.Schema({
  internshipId: { type: mongoose.Schema.Types.ObjectId, required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  qualification: { type: String, required: true },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'under-review'],
    default: 'pending',
  },
  appliedAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }, // Added updatedAt field
}, { collection: 'internshipapplications' });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'PUT') {
    res.setHeader('Allow', ['PUT']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const { id, status } = req.body;

  // Validate input
  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid application ID' });
  }
  if (!status || !['pending', 'approved', 'rejected', 'under-review'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status value' });
  }

  try {
    // Connect to the userDB database
    await connectDB('userDB'); // Use the dbName from db.ts
    const connection = getConnection('userDB'); // Get the existing connection
    const InternshipApplication = connection.model('InternshipApplication', internshipApplicationSchema, 'internshipapplications');

    // Update the application status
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