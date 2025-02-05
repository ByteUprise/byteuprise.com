import { Endpoint } from 'payload';
import { PayloadHandler, PayloadRequest } from 'payload/types';
import { Response, NextFunction } from 'express';

const getStatsHandler: PayloadHandler = async (
  req: PayloadRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const stats = await req.payload.find({
      collection: 'blogview' as const, // Ensure correct type
    });

    res.json(stats.docs);
  } catch (error) {
    next(error);
  }
};

const getStats: Endpoint = {
  path: '/stats',
  method: 'get',
  handler: [getStatsHandler], // Ensure it's an array
};

export default getStats;
