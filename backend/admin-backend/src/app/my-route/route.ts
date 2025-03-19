// import configPromise from '@payload-config'
// import { getPayload } from 'payload'
// import mongoose from 'mongoose'
// import { userDB } from '../../payload.config'

// export const GET = async (req: any) => {
//   try {
//     const { searchParams } = new URL(req.url);
//     const userId = searchParams.get('userId');

//     const payload = await getPayload({
//       config: configPromise,
//     });

//     const mainInternships = await payload.find({ collection: 'internships' });
//     const userJobs = await userDB.collection('jobs').find({}).toArray();

//     let applications: any = [];
//     if (userId) {
//       applications = await userDB.collection('applications').find({ userId }).toArray();
//     }

//     return new Response(JSON.stringify({ mainInternships, userJobs, applications }), { status: 200 });
//   } catch (error) {
//     console.error('Error fetching data:', error);
//     return new Response(JSON.stringify({ error: 'Failed to fetch data' }), { status: 500 });
//   }
// };

// export const POST = async (req: any) => {
//   try {
//     const { userId, jobId } = await req.json();

//     const user = await userDB.collection('users').findOne({ userId });
//     if (!user) {
//       return new Response(JSON.stringify({ error: 'User not found' }), { status: 404 });
//     }

//     const job = await userDB.collection('jobs').findOne({ _id: new mongoose.Types.ObjectId(jobId) });
//     if (!job) {
//       return new Response(JSON.stringify({ error: 'Job not found' }), { status: 404 });
//     }

//     const existingApplication = await userDB.collection('applications').findOne({ userId, jobId });
//     if (existingApplication) {
//       return new Response(JSON.stringify({ error: 'User has already applied for this job' }), { status: 400 });
//     }

//     const application = {
//       userId,
//       jobId,
//       status: 'pending',
//       appliedAt: new Date(),
//     };
//     await userDB.collection('applications').insertOne(application);

//     const payload = await getPayload({ config: configPromise });
//     await payload.update({
//       collection: 'internships',
//       id: job.internshipId,
//       data: { status: 'active' },
//     });

//     return new Response(JSON.stringify({ message: 'Application submitted successfully', application }), { status: 200 });
//   } catch (error) {
//     console.error('Error submitting application:', error);
//     return new Response(JSON.stringify({ error: 'Failed to submit application' }), { status: 500 });
//   }
// };