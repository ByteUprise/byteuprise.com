import type { NextApiRequest, NextApiResponse } from 'next';
import { connectMongo } from '@/lib/mongodb';
import Internship from '@/models/Internship';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await connectMongo();

  const { userId } = req.query;

  if (!userId) {
    return res.status(400).json({ message: 'User ID is required' });
  }

  try {
    const internships = await Internship.find({ userId });
    res.status(200).json({ internships, count: internships.length });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
}
