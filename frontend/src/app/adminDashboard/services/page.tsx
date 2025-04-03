import Image from "next/image";
import Navigation from '../admin_payment/navigation';
import {
  Bell,
  Settings,
  Users,
  Briefcase,
  DollarSign,
  TicketCheck,
  List,
  Cog,
  Search,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="p-4 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center mb-4 md:mb-0">
          <Image
            src="/images/byte.png"
            alt="ByteUprise Logo"
            width={125}
            height={10}
            className="object-contain"
          />
        </div>
        <div className="flex items-center gap-4 flex-grow justify-center mb-4 md:mb-0">
          <div className="relative w-full max-w-md">
            <input
              type="text"
              placeholder="Search anything..."
              className="w-full py-2 pl-4 pr-10 bg-white text-black rounded-full focus:outline-none"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-purple-500" />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="bg-purple-600 hover:bg-purple-700 text-white rounded-md px-4 py-2">
            New Service
          </button>
          <Bell className="w-6 h-6 text-white" />
          <Settings className="w-6 h-6 text-white" />
          <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden flex items-center justify-center">
            <Image
              src="/placeholder.svg?height=40&width=40"
              alt="User avatar"
              width={40}
              height={40}
              className="object-cover"
            />
          </div>
        </div>
      </header>
      <Navigation />
      {/* Main Content */}
      <main className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            {
              title: "Active Internships",
              value: "24",
              growth: "12%",
              icon: <Users className="w-6 h-6 text-white" />,
              growthColor: "text-green-400",
            },
            {
              title: "Active Projects",
              value: "15",
              growth: "8%",
              icon: <Briefcase className="w-6 h-6 text-white" />,
              growthColor: "text-green-400",
            },
            {
              title: "Total Revenue",
              value: "$52,000",
              growth: "15%",
              icon: <DollarSign className="w-6 h-6 text-white" />,
              growthColor: "text-green-400",
            },
            {
              title: "Support Tickets",
              value: "8",
              growth: "3%",
              icon: <TicketCheck className="w-6 h-6 text-white" />,
              growthColor: "text-red-400",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 text-white p-4 rounded-2xl shadow-lg flex justify-between items-center"
            >
              <div>
                <div className="text-sm text-gray-300">{stat.title}</div>
                <div className="text-3xl font-bold mt-1">{stat.value}</div>
                <div className={`${stat.growthColor} text-sm mt-1`}>
                  <span className="inline-block transform rotate-45 mr-1">↑</span>
                  {stat.growth} from last month
                </div>
              </div>
              <div className="bg-purple-600 p-3 rounded-full">
                {stat.icon}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Quick Links</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              className="group flex items-center justify-center gap-2 text-[#8C52FF] text-sm md:text-base relative border border-white hover:bg-[#8C52FF] hover:text-white hover:border-[#8C52FF] px-4 py-2 rounded-full transition-all duration-300 overflow-hidden whitespace-nowrap"
              style={{ width: 'auto', minWidth: '150px' }}
            >
              <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
              <List className="w-5 h-5 text-purple-500" />
              <span className="text-purple-400">Oversee Projects</span>
            </button>
            <button
              className="group flex items-center justify-center gap-2 text-[#8C52FF] text-sm md:text-base relative border border-white hover:bg-[#8C52FF] hover:text-white hover:border-[#8C52FF] px-4 py-2 rounded-full transition-all duration-300 overflow-hidden whitespace-nowrap"
              style={{ width: 'auto', minWidth: '150px' }}
            >
              <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[60%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
              <Cog className="w-5 h-5" />
              <span>Manage Services</span>
            </button>
          </div>
        </div>

        {/* Services Table */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Services</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-3 px-4 font-medium text-gray-400">Service Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-400">Price</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-400">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    name: "Web Development",
                    price: "$5,000",
                    status: "Active",
                    color: "bg-green-500",
                  },
                  {
                    name: "UI/UX Design",
                    price: "$3,000",
                    status: "Pending",
                    color: "bg-yellow-500",
                  },
                ].map((service, i) => (
                  <tr key={i} className="border-b border-gray-800 bg-gray-900 bg-opacity-30">
                    <td className="py-3 px-4">{service.name}</td>
                    <td className="py-3 px-4">{service.price}</td>
                    <td className="py-3 px-4">
                      <span className={`${service.color} text-white text-xs px-2 py-1 rounded-full`}>
                        {service.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-purple-400 hover:text-purple-300 text-sm rounded-md">
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Client Projects */}
        <div>
          <h2 className="text-xl font-bold mb-4">Client Projects</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-3 px-4 font-medium text-gray-400">Project Name</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-400">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    name: "E-commerce Platform",
                    status: "Open",
                    color: "bg-green-500",
                  },
                  {
                    name: "Mobile App Development",
                    status: "Closed",
                    color: "bg-red-500",
                  },
                ].map((project, i) => (
                  <tr key={i} className="border-b border-gray-800 bg-gray-900 bg-opacity-30">
                    <td className="py-3 px-4">{project.name}</td>
                    <td className="py-3 px-4">
                      <span className={`${project.color} text-white text-xs px-2 py-1 rounded-full`}>
                        {project.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-purple-400 hover:text-purple-300 text-sm rounded-md">
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}