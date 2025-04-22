import type { NextApiRequest, NextApiResponse } from 'next';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';

// Define the job application schema for 'apply-for-job' collection
const jobApplicationSchema = new mongoose.Schema(
  {
    studentId: mongoose.Schema.Types.ObjectId,
    jobId: mongoose.Schema.Types.ObjectId,
    title: String,
    name: String,
    email: String,
    qualification: String,
    status: { type: String, default: 'pending' },
    appliedAt: { type: Date, default: Date.now },
  },
  { strict: false }
);

let JobAppModel: mongoose.Model<any>;

function getJobAppModel(conn: mongoose.Connection) {
  if (!conn.models.UserJobApplication) {
    JobAppModel = conn.model('UserJobApplication', jobApplicationSchema, 'apply for job');
  } else {
    JobAppModel = conn.models.UserJobApplication;
  }
  return JobAppModel;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { studentId } = req.query;

  if (!studentId || typeof studentId !== 'string') {
    return res.status(400).json({ message: 'Student ID is required in query string' });
  }

  try {
    const userConn = await connectDB(process.env.MONGODB_URI_USER!, 'user');
    const JobApplication = getJobAppModel(userConn);

    // Count approved applications for the given studentId
    const approvedApplicationCount = await JobApplication.countDocuments({
      studentId,
      status: 'approved',
    });

    return res.status(200).json({ approvedApplicationCount });
  } catch (error: any) {
    console.error('[ApprovedJobAppCount Error]', error.message);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}
