'use client';
import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
} from 'recharts';

const lineData = [
  { year: '2019', AI: 30, Cloud: 50, IoT: 20 },
  { year: '2020', AI: 40, Cloud: 60, IoT: 30 },
  { year: '2021', AI: 50, Cloud: 70, IoT: 45 },
  { year: '2022', AI: 65, Cloud: 80, IoT: 55 },
  { year: '2023', AI: 80, Cloud: 90, IoT: 70 },
];

const pieData = [
  { name: 'AI & ML', value: 40, color: '#3366CC' },
  { name: 'Cloud Services', value: 30, color: '#109618' },
  { name: 'Cybersecurity', value: 20, color: '#FF9900' },
  { name: 'IoT', value: 10, color: '#DC3912' },
];

const barData = [
  { name: 'Marketing', '2022': 350, '2023': 410 },
  { name: 'Talent', '2022': 280, '2023': 370 },
  { name: 'Infrastructure', '2022': 300, '2023': 390 },
  { name: 'R&D', '2022': 320, '2023': 420 },
];

const radarData = [
  { region: 'North America', index: 90 },
  { region: 'Middle East', index: 65 },
  { region: 'Latin America', index: 60 },
  { region: 'Asia Pacific', index: 75 },
  { region: 'Europe', index: 80 },
];

const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  outerRadius,
  index,
}: {
  cx: number;
  cy: number;
  midAngle: number;
  outerRadius: number;
  index: number;
}) => {
  const RADIAN = Math.PI / 180;
  const radius = outerRadius + 15;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="#000"
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
      className="text-sm font-medium"
    >
      {pieData[index].name}
    </text>
  );
};

export default function Dashboard() {
  return (
    <div className="bg-black text-white pb-20 px-4 lg:px-16">
      <div className="text-center">
        <h1 className="font-bold text-[32px] md:text-[60px]">Industry Insights Dashboard</h1>
        <p className="pt-4 pb-4 md:text-[24px] text-[16px]">Track Key metrics and industry growth indicators</p>
      </div>

      {/* First row */}
      <div className="flex flex-wrap justify-center gap-8">
        {/* Line Chart */}
        <div className="bg-white p-4 w-full md:w-[90%] lg:w-[550px] h-[400px] mt-14 text-black">
          <p className="font-semibold mb-2">Technology Adoption Trends</p>
          <ResponsiveContainer width="100%" height="90%">
            <LineChart data={lineData}>
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend verticalAlign="top" align="center" wrapperStyle={{ paddingBottom: '10px' }} />
              <Line type="monotone" dataKey="AI" stroke="#3366CC" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="Cloud" stroke="#109618" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="IoT" stroke="#FF9900" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>


       {/* Pie Chart */}
       {/* Pie Chart */}
<div className="bg-white p-4 w-full md:w-[90%] lg:w-[550px] h-[400px] mt-14 text-black">
  <p className="font-semibold mb-2">Market Growth Forecast</p>
  <ResponsiveContainer width="100%" height="90%">
    <PieChart>
      <Pie
        data={pieData}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        outerRadius={100}
        labelLine={true} // ✅ Enable callout lines
        label={renderCustomizedLabel}
        startAngle={90}
        endAngle={-270}
      >
        {pieData.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={entry.color.trim()} stroke="none" />
        ))}
      </Pie>
      <Legend
        layout="vertical"
        verticalAlign="middle"
        align="left"
        iconType="circle"
        wrapperStyle={{ fontSize: '14px', left: -10, top: 0 }}
      />
    </PieChart>
  </ResponsiveContainer>
</div>

      </div>

      {/* Second row */}
      <div className="flex flex-wrap justify-center gap-8">
        {/* Bar Chart */}
        <div className="bg-white  p-4 w-full md:w-[100%] lg:w-[550px] h-[400px] mt-14 text-black">
          <p className="font-semibold mb-2">Investment Distribution</p>
          <ResponsiveContainer width="100%" height="90%">
            <BarChart
              layout="vertical"
              data={barData}
              margin={{ left: 20, right: 10, top: 10, bottom: 10 }}
            >
              <XAxis
                type="number"
                domain={[0, 500]}
                ticks={[0, 100, 200, 300, 400, 500]} // ✅ Added this line
              />
              <YAxis
                type="category"
                dataKey="name"
                tick={{ fontSize: 14 }}
                width={90}
              />
              <Tooltip />
              <Legend verticalAlign="top" />
              <Bar dataKey="2022" fill="#3366CC" barSize={16} />
              <Bar dataKey="2023" fill="#109618" barSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Radar Chart */}
        <div className="bg-white p-4 w-full md:w-[90%] lg:w-[550px] h-[400px] mt-14 text-black">
          <p className="font-semibold mb-2">Regional Innovation Index</p>
          <ResponsiveContainer width="100%" height="90%">
            <RadarChart outerRadius="80%" data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="region" stroke="#999" fontSize={12} />
              <Radar
                name="Innovation"
                dataKey="index"
                stroke="#3366CC"
                fill="#3366CC"
                fillOpacity={0.3}
                strokeWidth={3}
                dot={{ fill: '#3366CC', r: 4 }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
