import { PayloadRequest } from 'payload';
import { Response } from 'express';

const getStatsHandler = async (req: PayloadRequest, res: Response): Promise<void> => {
  try {
    const stats = await req.payload.find({
      collection: 'blogview',
    });

    res.status(200).json(stats.docs); // ✅ Properly returning a Response object
  } catch (error) {
    res.status(500).json({
      message: 'Internal Server Error',
      error: (error as Error).message,
    });
  }
};

export default getStatsHandler;
