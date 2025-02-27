import React from "react";

interface Program {
  title: string;
  company: string;
  remainingTime: string;
  progress: number;
  status: string;
}

const programs: Program[] = [
  {
    title: "Web Development Internship",
    company: "TechCorp Solutions",
    remainingTime: "3 months remaining",
    progress: 65,
    status: "Active",
  },
  {
    title: "UI/UX Design Training",
    company: "Design Academy",
    remainingTime: "2 months remaining",
    progress: 40,
    status: "Active",
  },
];

const Progress: React.FC = () => {
  return (
<<<<<<< HEAD
    <div className="p-6 rounded-lg shadow-lg w-full max-w-2xl mx-auto h-auto bg-custom-gradient-2 hover:bg-custom-gradient border border-[#8C52FF]">
      <h2 className="text-white text-lg font-semibold mb-4">Active Programs</h2>
      <div className="space-y-4">
        {programs.map((program, index) => (
          <div
            key={index}
            className="p-4 rounded-lg shadow-md h-auto bg-custom-gradient-2 hover:bg-custom-gradient border border-[#8C52FF]"
          >
=======
    <div className=" p-6 rounded-lg shadow-lg w-full max-w-2xl mx-auto  h-auto bg-custom-gradient-2 hover:bg-custom-gradient border border-[#8C52FF]">
      <h2 className="text-white text-lg font-semibold mb-4 ">Active Programs</h2>
      <div className="space-y-4">
        {programs.map((program, index) => (
          <div key={index} className=" p-4 rounded-lg shadow-md h-auto bg-custom-gradient-2 hover:bg-custom-gradient border border-[#8C52FF]">
>>>>>>> 57c84433347e6a51490dafc213a5a4d54cacf9c0
            <div className="flex justify-between items-center mb-2">
              <div>
                <h3 className="text-white text-md font-medium">{program.title}</h3>
                <p className="text-gray-400 text-sm">
                  {program.company} • {program.remainingTime}
                </p>
              </div>
              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-md">
                {program.status}
              </span>
            </div>
            <div>
              <p className="text-gray-300 text-sm mb-1">Progress</p>
              <div className="w-full bg-gray-700 h-2 rounded-full">
                <div
                  className="bg-purple-500 h-2 rounded-full"
                  style={{ width: `${program.progress}%` }}
                ></div>
              </div>
              <p className="text-gray-300 text-right text-sm mt-1">{program.progress}%</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Progress;
