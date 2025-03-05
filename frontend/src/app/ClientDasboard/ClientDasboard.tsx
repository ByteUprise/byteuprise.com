'use client';

import { useState } from 'react';
import { Plus, List, FileText, Headphones } from 'lucide-react';

const activities = [
  {
    id: 1,
    title: 'UI/UX Design Service Request',
    description: 'Requested a complete redesign for the mobile app interface',
    status: 'In Progress',
    statusColor: 'bg-yellow-500',
    buttonText: 'View Details',
    time: '2 hours ago',
  },
  {
    id: 2,
    title: 'Project Milestone Completed',
    description: 'Frontend development phase completed for the dashboard',
    status: 'Completed',
    statusColor: 'bg-green-500',
    buttonText: 'View Details',
    time: 'Yesterday',
  },
  {
    id: 3,
    title: 'Team Meeting Scheduled',
    description: 'Weekly progress review meeting with the design team',
    status: 'Upcoming',
    statusColor: 'bg-blue-500',
    buttonText: 'Join Meeting',
    time: '2 days ago',
  },
  {
    id: 4,
    title: 'System Maintenance Notice',
    description: 'Scheduled maintenance window for server updates',
    status: 'Important',
    statusColor: 'bg-red-500',
    buttonText: 'Read More',
    time: '3 days ago',
  },
];

export default function DashboardPage() {
  const [search, setSearch] = useState('');

  const filteredActivities = activities.filter((activity) =>
    activity.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-10">
      {/* Navigation Bar */}
      <nav className="flex space-x-6 bg-gray-900 p-3 rounded-lg text-gray-300">
        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg">DASHBOARD</button>
        <span>Services</span>
        <span>Hiring</span>
        <span>ERP Details</span>
        <span>Resources</span>
        <span>Blogs</span>
        <span>Payments</span>
      </nav>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {/* Ongoing Services Card */}
        <div className="relative bg-black rounded-2xl border border-purple-500 shadow-lg p-6 before:absolute before:bottom-0 before:right-0 before:w-1/2 before:h-1/2 before:bg-gradient-to-br before:from-transparent before:to-purple-500 before:opacity-50 before:rounded-2xl">
          <div className="flex items-center space-x-4">
            <div className="bg-purple-600 p-3 rounded-xl">🚀</div>
            <div>
              <h3 className="text-lg font-semibold">Ongoing Services</h3>
              <p className="text-2xl font-bold">3</p>
            </div>
          </div>
        </div>

        {/* Completed Services Card (Purple Glow) */}
        <div className="relative bg-black rounded-2xl border border-purple-500 shadow-lg p-6 before:absolute before:bottom-0 before:right-0 before:w-1/2 before:h-1/2 before:bg-gradient-to-br before:from-transparent before:to-purple-500 before:opacity-50 before:rounded-2xl">
          <div className="flex items-center space-x-4">
            <div className="bg-green-600 p-3 rounded-xl">✅</div>
            <div>
              <h3 className="text-lg font-semibold">Completed Services</h3>
              <p className="text-2xl font-bold">5</p>
            </div>
          </div>
        </div>

        {/* Pending Invoices Card (Purple Glow) */}
        <div className="relative bg-black rounded-2xl border border-purple-500 shadow-lg p-6 before:absolute before:bottom-0 before:right-0 before:w-1/2 before:h-1/2 before:bg-gradient-to-br before:from-transparent before:to-purple-500 before:opacity-50 before:rounded-2xl">
          <div className="flex items-center space-x-4">
            <div className="bg-yellow-500 p-3 rounded-xl">📄💲</div>
            <div>
              <h3 className="text-lg font-semibold">Pending Invoices</h3>
              <p className="text-2xl font-bold">1</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        {/* Recent Activity */}
        <div className="relative bg-black rounded-2xl border border-purple-500 shadow-lg p-6 md:col-span-2 before:absolute before:bottom-0 before:right-0 before:w-1/2 before:h-1/2 before:bg-gradient-to-br before:from-transparent before:to-purple-500 before:opacity-50 before:rounded-2xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Recent Activity</h2>
            <input
              type="text"
              placeholder="🔍Search activities..."
              className="bg-gray-800 text-white px-3 py-2 rounded-lg outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Activity List */}
          <div className="space-y-4">
            {filteredActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-4">
                <div className={`${activity.statusColor} w-3 h-3 rounded-full mt-1`} />
                <div className="flex-1">
                  <h3 className="font-semibold">{activity.title}</h3>
                  <p className="text-gray-400 text-sm">{activity.description}</p>
                  <div className="flex space-x-2 mt-2">
                    <span className={`text-xs px-2 py-1 rounded ${activity.statusColor}`}>
                      {activity.status}
                    </span>
                    <button className="bg-purple-600 text-xs px-3 py-1 rounded">{activity.buttonText}</button>
                  </div>
                </div>
                <p className="text-gray-400 text-xs">{activity.time}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="relative bg-black rounded-2x1 border border-purple-500 shadow-lg p-6 before:absolute before:bottom-0 before:right-0 before:w-1/2 before:h-1/2 before:bg-gradient-to-br before:from-transparent before:to-purple-500 before:opacity-50 before:rounded-2xl">
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center  justify-center gap-2 bg-purple-600 text-white font-semibold py-3 rounded-lg hover:bg-purple-700 transition p-6">
              <Plus size={18} /> Request New Service
            </button>
            <button className="w-full flex items-center justify-center gap-2 border border-purple-500 text-purple-400 font-semibold py-3 rounded-lg hover:bg-purple-500 hover:text-white transition">
              <List size={18} /> View All Services
            </button>
            <button className="w-full flex items-center justify-center gap-2 border border-purple-500 text-purple-400 font-semibold py-3 rounded-lg hover:bg-purple-500 hover:text-white transition">
              <FileText size={18} /> Check Invoice
            </button>
            <button className="w-full flex items-center justify-center gap-2 border border-purple-500 text-purple-400 font-semibold py-3 rounded-lg hover:bg-purple-500 hover:text-white transition">
              <Headphones size={18} /> Contact Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
