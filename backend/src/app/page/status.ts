// pages/api/internshipCount.ts
import { NextApiRequest, NextApiResponse } from 'next';
import payload from 'payload';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
     //Initialize Payload with serverless-specific options
    //await payload.init({
      //secret: process.env.PAYLOAD_SECRET || '8a5ccccf426a64dc150ebd4f',
      //mongoURL: process.env.DATABASE_URI || 'mongodb://127.0.0.1/backend',
      //express: null, // Required for serverless environments
   // });

    // Query to count active internships
    const activeCount = await payload.find({
      collection: 'internships',
      where: {
        active: {
          equals: true,
        },
      },
      limit: 0,
    });

    // Query to count inactive internships
    const inactiveCount = await payload.find({
      collection: 'internships',
      where: {
        active: {
          equals: false,
        },
      },
      limit: 0,
    });

    // Return counts
    res.status(200).json({
      active: activeCount.totalDocs,
      inactive: inactiveCount.totalDocs,
    });
  } catch (error) {
    console.error('Error fetching internship status:', error);
    res.status(500).json({ error: 'Failed to fetch internship status' });
  }
}
