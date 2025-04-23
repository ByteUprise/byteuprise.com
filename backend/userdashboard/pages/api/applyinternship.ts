import type { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '@/lib/db';
import { getInternshipModel } from '@/models/admin/applyinternship';
import { getStudentModel } from '@/models/user/user';
import mongoose from 'mongoose';

// User DB internship application schema + model
const userInternshipAppSchema = new mongoose.Schema(
  {
    internshipId: mongoose.Schema.Types.ObjectId,
    studentId: mongoose.Schema.Types.ObjectId,
    title: String, // <-- Added title here
    name: String,
    email: String,
    qualification: String,
    status: {
      type: String,
      default: 'pending',
    },
    appliedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

let UserInternshipAppModel: mongoose.Model<any>;

function getUserInternshipAppModel(conn: mongoose.Connection) {
  if (!conn.models.UserInternshipApplication) {
    UserInternshipAppModel = conn.model(
      'UserInternshipApplication',
      userInternshipAppSchema,
      'internshipapplications'
    );
  } else {
    UserInternshipAppModel = conn.models.UserInternshipApplication;
  }
  return UserInternshipAppModel;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { studentEmail, name, qualification } = req.body;

  if (!studentEmail || !name || !qualification) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const status = 'pending';

  try {
    // Connect to user and admin DBs
    const userConn = await connectDB(process.env.MONGODB_URI_USER!, 'user');
    const adminConn = await connectDB(process.env.MONGODB_URI_ADMIN!, 'admin');

    const Internship = getInternshipModel(adminConn);
    const Student = getStudentModel(userConn);
    const UserInternshipApplication = getUserInternshipAppModel(userConn);

    // Get the latest internship
    const internship = await Internship.findOne().sort({ createdAt: -1 });
    if (!internship) {
      return res.status(404).json({ message: 'No internships available' });
    }

    // Find the student
    const student = await Student.findOne({ email: studentEmail });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Save to user DB collection: internshipapplications
    const application = await UserInternshipApplication.create({
      internshipId: internship._id,
      studentId: student._id,
      title: internship.title || 'Untitled Internship', // <-- Save internship title
      name,
      email: studentEmail,
      qualification,
      status,
    });

    // Save a reference in student's embedded field
    const appliedInternshipData = {
      internshipId: internship._id,
      title: internship.title || 'Untitled Internship',
      appliedAt: application.appliedAt || new Date(),
      status,
    };

    student.appliedInternships.push(appliedInternshipData);
    await student.save();

    return res.status(201).json({
      message: 'Internship application submitted successfully',
      internshipTitle: internship.title,
      appliedAt: appliedInternshipData.appliedAt,
      status,
    });

  } catch (error: any) {
    console.error('[ApplyInternship Error]', error.message, error);
    return res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}
