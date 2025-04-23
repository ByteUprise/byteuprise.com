import { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '../../../lib/db';
import mongoose from 'mongoose';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const adminDbUri = process.env.MONGODB_URI_ADMIN || '';
    if (!adminDbUri) {
      throw new Error('MONGODB_URI_ADMIN is not defined');
    }

    const connection = await connectDB(adminDbUri, 'test');
    console.log('Connected to database:', connection.name);

    const jobsCollection = connection.collection('jobs');
    const totalJobs = await jobsCollection.countDocuments();
    console.log('Total jobs counted (direct):', totalJobs);

    const sampleJob = await jobsCollection.findOne();
    console.log('Sample job (direct):', sampleJob);

    res.status(200).json({ total: totalJobs });
  } catch (error) {
    console.error('Error in handler:', error);
    res.status(500).json({ message: 'Error fetching total jobs', error });
  }
}