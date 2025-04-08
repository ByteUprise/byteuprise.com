import type { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '../../lib/db';
import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    applications: { type: Number, default: 0 },
    status: { type: String, enum: ['Open', 'Closed'], default: 'Open' },
  },
  { timestamps: true }
);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const clientDB = await connectDB(process.env.MONGODB_URI_CLIENT as string, 'clientDB');

    const Job = clientDB.models.Job || clientDB.model('Job', JobSchema);

    if (req.method === 'GET') {
      const jobs = await Job.find({});
      return res.status(200).json({ success: true, jobs });
    }

    if (req.method === 'POST') {
      const { title, description, status } = req.body;

      if (!title || !description) {
        return res.status(400).json({ success: false, message: 'Missing title or description' });
      }

      const newJob = await Job.create({
        title,
        description,
        status: status || 'Open',
      });

      return res.status(201).json({ success: true, job: newJob });
    }

    return res.status(405).json({ success: false, message: 'Method not allowed' });
  } catch (error) {
    console.error('Error in job API:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
}
