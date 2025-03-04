import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../../lib/db";
import Job from "../../../models/Job";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== "PUT") {
        return res.status(405).json({ error: "Method Not Allowed" });
    }

    await connectDB();
    const { id, title, description, status } = req.body;

    try {
        if (!id) {
            return res.status(400).json({ error: "Job ID is required" });
        }

        const job = await Job.findByIdAndUpdate(
            id,
            { title, description, status },
            { new: true }
        );

        if (!job) {
            return res.status(404).json({ error: "Job not found" });
        }

        return res.status(200).json({
            message: "Job updated successfully",
            job: {
                _id: job._id,
                title: job.title,
                description: job.description,
                applications: job.applications,
                status: job.status,
                actions: {
                    edit: `/Job/editJob`,
                    delete: `/Job/deleteJob`,
                },
            },
        });
    } catch (error: any) {
        return res.status(500).json({ error: error.message });
    }
}