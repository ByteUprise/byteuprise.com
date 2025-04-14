import mongoose from 'mongoose';

const internshipApplicationSchema = new mongoose.Schema({
  internshipId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'Internship',
  },
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'user',
  },
  name: String,
  email: String,
  qualification: String,
  appliedAt: {
    type: Date,
    default: Date.now,
  },
});

export const getInternshipApplicationModel = (connection: mongoose.Connection) =>
  connection.model('InternshipApplication', internshipApplicationSchema);
