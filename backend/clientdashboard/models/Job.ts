import mongoose from "mongoose";
const JobSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    applications: [String], // application IDs or emails
    clientId: { type: String, required: true }, // 👈 Add this line
    status: { type: String, enum: ["Open", "Close", "Mail"], default: "Open" },
    createdAt: { type: Date, default: Date.now },
});
export default mongoose.models.Job || mongoose.model("Job", JobSchema);