import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../../lib/db";
import Job from "../../../models/Job";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method Not Allowed" });
    }

    await connectDB();
    const { title, description } = req.body;

    try {
        if (!title || !description) {
            return res.status(400).json({ error: "Title and description are required" });
        }

        const newJob = new Job({ title, description });
        await newJob.save();

        return res.status(201).json({ message: "Job posted successfully", job: newJob });
    } catch (error: any) {
        return res.status(500).json({ error: error.message });
    }
}