import type { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '@/lib/db';
import { getInternshipModel } from '@/models/admin/applyinternship';
import { getInternshipApplicationModel } from '@/models/admin/internshipapplication';
import { getStudentModel } from '@/models/user/user';
import mongoose from 'mongoose';

// User DB internship application schema + model
const userInternshipAppSchema = new mongoose.Schema(
  {
    internshipId: mongoose.Schema.Types.ObjectId,
    studentId: mongoose.Schema.Types.ObjectId,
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
    UserInternshipAppModel = conn.model('UserInternshipApplication', userInternshipAppSchema, 'internshipapplications');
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
    // Connect to databases
    const adminConn = await connectDB(process.env.MONGODB_URI_ADMIN!, 'admin');
    const userConn = await connectDB(process.env.MONGODB_URI_USER!, 'user');

    const Internship = getInternshipModel(adminConn);
    const InternshipApplication = getInternshipApplicationModel(adminConn);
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

    // Check for duplicates
    // const alreadyApplied = student.appliedInternships?.some(app =>
    //   app.internshipId.toString() === internship._id.toString()
    // );
    // if (alreadyApplied) {
    //   return res.status(409).json({ message: 'Already applied to this internship' });
    // }

    // Save to admin DB
   const newApplication = new InternshipApplication({
      internshipId: internship._id,
     studentId: student._id,
     name,
      email: studentEmail,
      qualification,
      status,
     });
     await newApplication.save();

    // Save to user DB collection: internshipapplications
    const applicatins =await UserInternshipApplication.create({
      internshipId: internship._id,
      studentId: student._id,
      name,
      email: studentEmail,
      qualification,
      status,
    });

    // Save a reference in student's embedded field
    const appliedInternshipData = {
      internshipId: internship._id,
      title: internship.title || 'Untitled Internship',
      appliedAt: newApplication.appliedAt || new Date(),
      status,
    };

    // if (!student.appliedInternships) {
    //   student.appliedInternships = [];
    // }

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
