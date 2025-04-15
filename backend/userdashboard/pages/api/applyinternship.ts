import type { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '@/lib/db';
import { getInternshipModel } from '@/models/admin/applyinternship';
import { getInternshipApplicationModel } from '@/models/admin/internshipapplication';
import { getStudentModel } from '@/models/user/user';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { studentEmail, name, qualification } = req.body;

  if (!studentEmail || !name || !qualification) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  try {
    const adminConn = await connectDB(process.env.MONGODB_URI_ADMIN!, 'admin');
    const userConn = await connectDB(process.env.MONGODB_URI_USER!, 'user');

    const Internship = getInternshipModel(adminConn);
    const InternshipApplication = getInternshipApplicationModel(adminConn);
    const Student = getStudentModel(userConn);

    const internship = await Internship.findOne().sort({ createdAt: -1 });
    if (!internship) {
      return res.status(404).json({ message: 'No internships available' });
    }

    const student = await Student.findOne({ email: studentEmail });
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    const newApplication = new InternshipApplication({
      internshipId: internship._id, // ✅ corrected key
      studentId: student._id,
      name,
      email: studentEmail,
      qualification
    });

    await newApplication.save();

    res.status(201).json({
      message: 'Internship application submitted successfully',
      internshipTitle: internship.title,
      appliedAt: newApplication.appliedAt
    });

  } catch (error: any) {
    console.error('[ApplyInternship Error]', error.message, error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
}
