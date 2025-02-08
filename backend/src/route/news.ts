import { Payload } from "payload";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method Not Allowed" });

  const payload = req.payload as Payload;
  const news = await payload.find({ collection: "newsletter" });

  res.status(200).json(news.docs);
}
