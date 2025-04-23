import type { NextApiRequest, NextApiResponse } from 'next';
import mongoose from 'mongoose';
import { connectDB, getConnection } from '../../../lib/db';

// Define the schema for the internship applications
const internshipApplicationSchema = new mongoose.Schema({
  internshipId: { type: mongoose.Schema.Types.ObjectId, required: true },
  studentId: { type: mongoose.Schema.Types.ObjectId, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  qualification: { type: String, required: true },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  appliedAt: { type: Date, default: Date.now }
}, { collection: 'internshipapplications' });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  try {
    // Connect to userDB
    await connectDB("userDB");
    const connection = getConnection("userDB");

    // Define model from schema
    const InternshipApplication = connection.model("InternshipApplication", internshipApplicationSchema, "internshipapplications");

    // Optional filter by status
    const query = req.query.status ? { status: req.query.status } : {};
    const applications = await InternshipApplication.find(query).lean();

    return res.status(200).json({
      message: 'Applications fetched successfully',
      data: applications
    });
  } catch (error) {
    console.error('API error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}