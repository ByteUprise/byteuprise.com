'use client';

import React from 'react';
import { FaFileUpload, FaCalendarAlt, FaUserTie } from 'react-icons/fa';

const UpcomingDeadlines = () => {
  const deadlines = [
    {
      title: 'Project Presentation',
      subtitle: 'Web Development Internship',
      dueIn: '2 days left',
      date: 'Dec 15, 2023',
      textColor: 'text-red-500',
    },
    {
      title: 'Design Assessment',
      subtitle: 'UI/UX Training',
      dueIn: '5 days left',
      date: 'Dec 18, 2023',
      textColor: 'text-yellow-500',
    },
  ];

  const actions = [
    { label: 'Submit Report', icon: <FaFileUpload />, bg: 'text-purple-400' },
    { label: 'Schedule Meeting', icon: <FaCalendarAlt />, bg: 'text-purple-400' },
    { label: 'Contact Mentor', icon: <FaUserTie />, bg: 'text-purple-400' },
  ];

  return (
    <div
      className="absolute top-[414px] left-[50%] translate-x-[-50%] md:top-[400px] md:left-[66%] md:translate-x-0 
                w-[400.52px] 
                h-[500s.23px] 
                bg-black text-white rounded-[30px] border border-gray-800 
                p-4 sm:p-6 md:p-[40px] shadow-lg"
    >
      <h2 className="text-lg md:text-xl font-bold">Upcoming Deadlines</h2>
      <div className="mt-3 md:mt-[11.99px]">
        {deadlines.map((deadline, index) => (
          <div key={index} className="mb-4">
            <h3 className="text-md md:text-lg font-semibold">{deadline.title}</h3>
            <p className="text-sm text-gray-400">{deadline.subtitle}</p>
            <p className={`text-sm font-medium ${deadline.textColor}`}>{deadline.dueIn}</p>
            <p className="text-xs text-gray-500">{deadline.date}</p>
          </div>
        ))}
      </div>

      <h2 className="text-lg md:text-xl font-bold mt-6">Quick Actions</h2>
      <div className="mt-3 md:mt-[11.99px] space-y-3">
        {actions.map((action, index) => (
          <button
            key={index}
            className="flex items-center justify-center w-full py-2 md:py-3 border border-gray-700 rounded-full hover:bg-custom-gradient transition"
          >
            <span className={`mr-2 ${action.bg}`}>{action.icon}</span> {action.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default UpcomingDeadlines;
