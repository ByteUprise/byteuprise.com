"use client"
import React, { MouseEvent } from 'react';
import { ArrowUp, BarChart2, ChevronRight, FileText, AlertTriangle } from "lucide-react";
import Head from './head'; // Import the Head component
import Navigation from './navigation'; // Import the Navigation component

// RippleButton Component
interface RippleButtonProps {
  text: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

const RippleButton = ({ text, icon, onClick }: RippleButtonProps) => {
  const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector('.ripple') as HTMLElement;
    ripple.style.left = '10%';
    ripple.style.top = '20%';
    ripple.classList.add('animate-ripple');
  };

  const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const ripple = button.querySelector('.ripple') as HTMLElement;
    ripple.classList.remove('animate-ripple');
  };

  return (
    <button
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group flex items-center gap-2 text-[#8C52FF] text-sm md:text-base relative inline-block border border-white hover:bg-[#8C52FF] hover:text-white hover:border-[#8C52FF] px-4 py-2 rounded-full transition-all duration-300 overflow-hidden whitespace-nowrap"
      style={{ width: 'auto', minWidth: '150px' }} // Set a minimum width and allow auto width
    >
      <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
      {icon}
      {text}
    </button>
  );
};

export default function FinancialDashboard() {
  // Sample data for the chart
  const chartData = [
    { day: "Mon", value: 750 },
    { day: "Tue", value: 900 },
    { day: "Wed", value: 880 },
    { day: "Thu", value: 950 },
    { day: "Fri", value: 1250 },
    { day: "Sat", value: 1240 },
    { day: "Sun", value: 1230 },
  ];

  // Find the max value for scaling
  const maxValue = Math.max(...chartData.map((item) => item.value));

  // Calculate the height percentage for each data point
  const calculateHeight = (value: number) => {
    return (value / maxValue) * 100;
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Include the Head component */}
      <Head />
      
      {/* Include the Navigation component */}
      <Navigation />

      <main className="p-6">
        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-8">
          <RippleButton text="View Revenue Reports" icon={<FileText className="h-4 w-4" />} />
          <RippleButton text="Manage Invoices" icon={<BarChart2 className="h-4 w-4" />} />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Total Revenue Card */}
          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 text-white p-4 rounded-2xl shadow-lg flex flex-col gap-2 h-auto">
            <div className="flex justify-between items-start mb-2">
              <div className="text-sm text-gray-300">Total Revenue</div>
              <div className="bg-green-500/20 p-1 rounded">
                <ArrowUp className="h-4 w-4 text-green-400" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">$30,924</div>
            <div className="text-xs text-gray-400">Compared to $24,389 last month</div>
          </div>

          {/* Monthly Growth Card */}
          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 text-white p-4 rounded-2xl shadow-lg flex flex-col gap-2 h-auto">
            <div className="flex justify-between items-start mb-2">
              <div className="text-sm text-gray-300">Monthly Growth</div>
              <div className="bg-green-500/20 p-1 rounded">
                <BarChart2 className="h-4 w-4 text-green-400" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-2 text-green-400">+15.3%</div>
            <div className="text-xs text-gray-400">Increased by 5.2% from last month</div>
          </div>

          {/* Pending Invoices Card */}
          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 text-white p-4 rounded-2xl shadow-lg flex flex-col gap-2 h-auto">
            <div className="flex justify-between items-start mb-2">
              <div className="text-sm text-gray-300">Pending Invoices</div>
              <div className="bg-yellow-500/20 p-1 rounded">
                <AlertTriangle className="h-4 w-4 text-yellow-400" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-2">15</div>
            <div className="text-xs text-gray-400">Total amount: $28,655</div>
          </div>
        </div>

        {/* Revenue Trends Chart */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Revenue Trends</h2>
          <div className="bg-gradient-to-br from-purple-900/10 to-purple-600/5 border border-purple-500/20 rounded-lg p-6 h-80">
            {/* Y-axis labels */}
            <div className="relative h-full">
              <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500">
                <div>1,500</div>
                <div>1,200</div>
                <div>900</div>
                <div>600</div>
                <div>300</div>
                <div>0</div>
              </div>

              {/* Chart grid lines */}
              <div className="ml-12 h-full flex flex-col justify-between">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="border-t border-gray-800 w-full h-0"></div>
                ))}
              </div>

              {/* Chart data */}
              <div className="absolute left-12 right-0 bottom-6 top-0">
                <div className="relative h-full w-full">
                  {/* Vertical line for Thursday */}
                  <div className="absolute left-[calc(3/6*100%)] h-full border-l border-gray-600 border-dashed"></div>

                  {/* Line chart */}
                  <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                    <polyline
                      points={chartData
                        .map((point, index) => {
                          const x = (index / (chartData.length - 1)) * 100;
                          const y = 100 - calculateHeight(point.value);
                          return `${x},${y}`;
                        })
                        .join(" ")}
                      fill="none"
                      stroke="#4f46e5"
                      strokeWidth="2"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />

                    {/* Data points */}
                    {chartData.map((point, index) => {
                      const x = (index / (chartData.length - 1)) * 100;
                      const y = 100 - calculateHeight(point.value);
                      return <circle key={index} cx={`${x}%`} cy={`${y}%`} r="4" fill="#4f46e5" />;
                    })}
                  </svg>

                  {/* X-axis labels */}
                  <div className="absolute bottom-[-24px] left-0 right-0 flex justify-between text-xs text-gray-500">
                    {chartData.map((point, index) => (
                      <div key={index}>{point.day}</div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Invoices */}
        <div>
          <h2 className="text-xl font-bold mb-4">Recent Invoices</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left py-3 text-xs font-medium text-gray-400">INVOICE ID</th>
                  <th className="text-left py-3 text-xs font-medium text-gray-400">AMOUNT</th>
                  <th className="text-left py-3 text-xs font-medium text-gray-400">STATUS</th>
                  <th className="text-right py-3 text-xs font-medium text-gray-400">ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-800">
                  <td className="py-4 text-sm">#INV-2024-001</td>
                  <td className="py-4 text-sm">$1,200.00</td>
                  <td className="py-4">
                    <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">Paid</span>
                  </td>
                  <td className="py-4 text-right">
                    <button className="text-purple-400 hover:text-purple-300 text-sm">View</button>
                  </td>
                </tr>
                <tr className="border-b border-zinc-800">
                  <td className="py-4 text-sm">#INV-2024-002</td>
                  <td className="py-4 text-sm">$850.00</td>
                  <td className="py-4">
                    <span className="bg-red-500/20 text-red-400 text-xs px-2 py-1 rounded">Pending</span>
                  </td>
                  <td className="py-4 text-right">
                    <button className="text-purple-400 hover:text-purple-300 text-sm">View</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex justify-end mt-6 gap-2">
            <RippleButton text="Previous" icon={<ChevronRight className="h-4 w-4 rotate-180" />} />
            <RippleButton text="Next" icon={<ChevronRight className="h-4 w-4" />} />
          </div>
        </div>
      </main>
    </div>
  );
}