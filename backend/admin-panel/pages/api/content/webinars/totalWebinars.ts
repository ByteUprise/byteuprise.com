import { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '../../../../lib/db';
import mongoose, { Model } from 'mongoose';

interface Webinar {
  _id: mongoose.Types.ObjectId;
  title: string;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
}

const webinarSchema = new mongoose.Schema({
  title: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  isActive: { type: Boolean, default: false },
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const connection = await connectDB(process.env.MONGODB_URI_ADMIN || '', 'test');
    const WebinarModel = connection.model<Webinar>('Webinar', webinarSchema);
    const totalWebinars = await WebinarModel.countDocuments({});
    res.status(200).json({ total: totalWebinars });
  } catch (error) {
    console.error('Error fetching total webinars:', error);
    res.status(500).json({ message: 'Error fetching total webinars', error });
  }
}
