import type { NextApiRequest, NextApiResponse } from 'next';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';

// Job application schema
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
    JobAppModel = conn.model('UserJobApplication', jobApplicationSchema, 'apply_job');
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
    return res.status(400).json({ message: 'Missing or invalid studentId' });
  }

  try {
    const userConn = await connectDB(process.env.MONGODB_URI_USER!, 'user');
    const JobApplication = getJobAppModel(userConn);

    const appliedJobs = await JobApplication.find({ studentId }).sort({ appliedAt: -1 });

    return res.status(200).json({ appliedJobs });
  } catch (error: any) {
    console.error('[FetchUserAppliedJobs Error]', error.message);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}
