import type { NextApiRequest, NextApiResponse } from 'next';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';

const internshipApplicationSchema = new mongoose.Schema(
  {
    internshipId: mongoose.Schema.Types.ObjectId,
    studentId: mongoose.Schema.Types.ObjectId,
    name: String,
    email: String,
    qualification: String,
    status: {
      type: String,
      default: 'pending',
    },
    appliedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { strict: false }
);

let InternshipAppModel: mongoose.Model<any>;

function getInternshipAppModel(conn: mongoose.Connection) {
  if (!conn.models.UserInternshipApplication) {
    InternshipAppModel = conn.model(
      'UserInternshipApplication',
      internshipApplicationSchema,
      'internshipapplications'
    );
  } else {
    InternshipAppModel = conn.models.UserInternshipApplication;
  }
  return InternshipAppModel;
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
    const InternshipApplication = getInternshipAppModel(userConn);

    const appliedInternships = await InternshipApplication.find({ studentId }).sort({ appliedAt: -1 });

    return res.status(200).json({ appliedInternships });
  } catch (error: any) {
    console.error('[FetchUserAppliedInternships Error]', error.message);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}
