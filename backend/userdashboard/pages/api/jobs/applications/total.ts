import { NextApiRequest, NextApiResponse } from 'next';
import mongoose from 'mongoose';

// Cache connections
const connections: { [key: string]: mongoose.Connection } = {};

// Reuse existing schema only for structure – won't create a new collection
const JobApplicationSchema = new mongoose.Schema({
  studentId: mongoose.Schema.Types.ObjectId,
  jobId: mongoose.Schema.Types.ObjectId,
  name: String,
  email: String,
  qualification: String,
  skills: [String],
}, { timestamps: true });

// Connect to userDB
async function connectToUserDB() {
  if (connections.userDB) return connections.userDB;
  const conn = await mongoose.createConnection(process.env.MONGODB_URI_USER!).asPromise();
  connections.userDB = conn;
  return conn;
}

// API Route
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).json({ message: 'Method not allowed' });

  try {
    const studentId = req.query.studentId as string;

    if (!studentId || !mongoose.Types.ObjectId.isValid(studentId)) {
      return res.status(400).json({ message: 'Missing or invalid studentId' });
    }

    const userDB = await connectToUserDB();

    // 👇 Find the existing collection: 'apply-for-job'
    const JobApplication = userDB.model('JobApplication', JobApplicationSchema, 'apply for job');

    const count = await JobApplication.countDocuments({
      studentId: new mongoose.Types.ObjectId(studentId),
    });

    return res.status(200).json({ count });
  } catch (error) {
    console.error('Job Application Count Error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
}
