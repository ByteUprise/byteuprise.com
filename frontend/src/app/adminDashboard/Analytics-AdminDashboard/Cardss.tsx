import { FaUsers, FaEye, FaChartLine } from "react-icons/fa";
import { IoTimeOutline } from "react-icons/io5";
import Image from "next/image";

export default function Dashboard() {
  const stats = [
    {
      title: "Total Visitors",
      value: "24,589",
      change: "+12.5%",
      icon: <FaUsers className="text-[#8C52FF] text-3xl" />,
      changeColor: "text-green-400",
    },
    {
      title: "Page Views",
      value: "98,756",
      change: "+8.2%",
      icon: <FaEye className="text-[#8C52FF] text-3xl" />,
      changeColor: "text-green-400",
    },
    {
      title: "Bounce Rate",
      value: "32.4%",
      change: "+2.1%",
      icon: <FaChartLine className="text-[#8C52FF] text-3xl" />,
      changeColor: "text-red-400",
    },
    {
      title: "Avg. Session",
      value: "4m 23s",
      change: "+0.8%",
      icon: <IoTimeOutline className="text-[#8C52FF] text-3xl" />,
      changeColor: "text-green-400",
    },
  ];

  return (
    <div className="bg-black p-6 min-h-screen flex flex-col items-center -mt-4">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-[#0a0a0a] text-white p-6 rounded-xl shadow-lg flex flex-col gap-3 bg-custom-gradient-2 hover:bg-custom-gradient border border-[#8c52ff6b]"
          >
            {/* Title */}
            <h3 className="text-lg font-semibold">{stat.title}</h3>

            {/* Icon and Value in Center */}
            <div className="flex items-center gap-2">
              {stat.icon}
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>

            {/* Percentage Change */}
            <p className={`${stat.changeColor} text-sm`}>{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Recent Activities & Support Tickets */}
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-full gap-6 w-full max-w-6xl mt-6">
        <Image
          
          src="/anyliss.png"

          alt="Recent Activities"
          width={600}
          height={350}
          className="w-full rounded-lg"
        />
        <Image
          src="/anylise.png"
          alt="Support Tickets"
          width={600}
          height={350}
          className="w-full rounded-lg"
        />
      </div>

      {/* User Activity Table */}
      <div className="bg-[#1E1F22] text-white p-6 rounded-lg w-full max-w-[1150px] mt-6">
        <h1 className="text-xl font-semibold mb-4">User Activity</h1>
        <div className="overflow-x-auto w-full h-auto">
          <table className="w-full border-collapse border-y border-white">
            <thead>
              <tr className="bg-[#2A2B2E] text-left text-sm">
                <th className="p-3 border-b border-white">User</th>
                <th className="p-3 border-b border-white">Page</th>
                <th className="p-3 border-b border-white">Action</th>
                <th className="p-3 border-b border-white">Time</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-700">
                <td className="p-3 flex items-center gap-2">
                  <Image
                    src="/i7.png"
                    alt="User"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-medium">John Smith</p>
                    <p className="text-xs text-gray-400">john@example.com</p>
                  </div>
                </td>
                <td className="p-3 text-gray-200">/products</td>
                <td className="p-3 text-gray-200">View</td>
                <td className="p-3 text-gray-200">2 minutes ago</td>
              </tr>
              <tr className="border-b border-gray-700">
                <td className="p-3 flex items-center gap-2">
                  <Image
                    src="/i7.png"
                    alt="User"
                    width={32}
                    height={32}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-medium">Sarah Johnson</p>
                    <p className="text-xs text-gray-400">sarah@example.com</p>
                  </div>
                </td>
                <td className="p-3 text-gray-200">/checkout</td>
                <td className="p-3 text-gray-200">Purchase</td>
                <td className="p-3 text-gray-200">5 minutes ago</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap justify-between items-center mt-4 text-sm">
          <button className="bg-gray-700 px-4 py-2 rounded text-white border-[1.24px] border-[#4B5563]">
            Previous
          </button>
          <button className="bg-purple-600 px-6 py-2 mx-2 rounded text-white">
            Next
          </button>
          <span className="mx-auto -mr-4">Showing 1 to 2 of 50 results</span>
        </div>
      </div>
    </div>
  );
}
