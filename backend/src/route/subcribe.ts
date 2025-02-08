import { Payload } from "payload";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method Not Allowed" });

  const { newsId } = req.body;
  if (!newsId) return res.status(400).json({ error: "Missing newsId" });

  const payload = req.payload as Payload;

  try {
    const newsItem = await payload.findByID({ collection: "newsletter", id: newsId });

    if (!newsItem) return res.status(404).json({ error: "News not found" });

    // Ensure safe handling of subscriptionCount
    const handleNewsItem = (newsItem: { subscriptionCount?: number | null }) => {
      return (newsItem.subscriptionCount ?? 0) + 1; // Convert null/undefined to 0 and increment
    };

    const updatedSubscriptionCount = handleNewsItem(newsItem);

    await payload.update({
      collection: "newsletter",
      id: newsId,
      data: { subscriptionCount: updatedSubscriptionCount }, // Ensure correct type
    });

    res.status(200).json({ message: "Subscription count updated" });
  } catch (error) {
    console.error("Error updating subscription count:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}
