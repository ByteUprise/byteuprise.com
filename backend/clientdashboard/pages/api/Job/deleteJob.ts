import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../../lib/db";
import Job from "../../../models/Job";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== "DELETE") {
        return res.status(405).json({ error: "Method Not Allowed" });
    }

    await connectDB();
    const { id } = req.body;

    try {
        if (!id) {
            return res.status(400).json({ error: "Job ID is required" });
        }

        const job = await Job.findByIdAndDelete(id);

        if (!job) {
            return res.status(404).json({ error: "Job not found" });
        }

        return res.status(200).json({ message: "Job deleted successfully" });
    } catch (error: any) {
        return res.status(500).json({ error: error.message });
    }
}