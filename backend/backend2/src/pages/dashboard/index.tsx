// src/pages/dashboard/index.tsx
import { InternshipCard } from "@/components/InternshipCard";

const internships = [
  {
    title: "Software Engineering Intern",
    company: "Tech Corp",
    location: "Remote",
    duration: "3 months",
    stipend: 1500,
    features: [
      "Work on cutting-edge technologies",
      "Mentorship from senior engineers",
      "Flexible working hours",
      "Certificate of completion",
    ],
    featured: true,
  },
  {
    title: "Data Science Intern",
    company: "Data Insights",
    location: "New York, USA",
    duration: "6 months",
    stipend: 2000,
    features: [
      "Analyze real-world datasets",
      "Build predictive models",
      "Collaborate with data scientists",
      "Stipend and bonuses",
    ],
  },
  {
    title: "Marketing Intern",
    company: "Growth Hackers",
    location: "London, UK",
    duration: "4 months",
    stipend: 1200,
    features: [
      "Create marketing campaigns",
      "Social media management",
      "SEO and content strategy",
      "Networking opportunities",
    ],
  },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-white py-20 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold">Internship Opportunities</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore exciting internship opportunities and kickstart your career.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {internships.map((internship, index) => (
            <InternshipCard key={index} {...internship} />
          ))}
        </div>
      </div>
    </div>
  );
}