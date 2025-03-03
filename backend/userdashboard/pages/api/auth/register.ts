import { UserModel } from "../../../models/User";
import bcrypt from "bcryptjs";
import connectDB from "../../../lib/db";
import { NextApiRequest, NextApiResponse } from "next";

// Function to generate Student ID
const generateStudentId = async (): Promise<string> => {
  const year = new Date().getFullYear();
  let studentId;
  let existingUser;
  do {
    const randomNumber = Math.floor(100 + Math.random() * 900);
    studentId = `STUD${year}${randomNumber}`;
    existingUser = await UserModel.findOne({ studentId });
  } while (existingUser);
  return studentId;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method Not Allowed" });
  }

  try {
    await connectDB(); // Ensure database connection

    // Explicitly define req.body type
    const { fullName, email, password }: { fullName: string; email: string; password: string } = req.body;

    // Check if user already exists
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    // Hash password correctly
    const passwordString = String(password).trim();
    if (!passwordString) {
      return res.status(400).json({ message: "Password is required" });
    }
    
    const salt = 10; // Ensure salt is a number
    const hashedPassword = await bcrypt.hash(passwordString, salt);
    


    // Generate Student ID
    const studentId = await generateStudentId();

    // Create new user
    const newUser = new UserModel({ fullName, email, password: hashedPassword, studentId });
    await newUser.save();

    res.status(201).json({ message: "User registered successfully", studentId });
  } catch (error: any) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error", error: error.message || error });
  }
}
