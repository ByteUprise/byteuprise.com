import mongoose from 'mongoose';

const InternshipSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  internshipName: { type: String, required: true },
  status: { type: String, enum: ['Applied', 'Pending', 'Selected', 'Rejected'] },
}, { timestamps: true });

export default mongoose.models.Internship || mongoose.model('Internship', InternshipSchema);
