import mongoose from "mongoose";

const JobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    applications: { type: Number, default: 0 },
    status: { type: String, enum: ["Open", "Close", "Mail"], default: "Open" },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Job || mongoose.model("Job", JobSchema);