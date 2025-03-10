import { GraduationCap, Briefcase, DollarSign, Ticket, Users, Plus, CheckCircle, AlertCircle, HelpCircle, Bug } from "lucide-react";

export default function Dashboard() {
  const stats = [
    { title: "Active Internships", value: "24", percentage: "12%", increase: true, icon: GraduationCap },
    { title: "Active Projects", value: "15", percentage: "8%", increase: true, icon: Briefcase },
    { title: "Total Revenue", value: "$52,000", percentage: "15%", increase: true, icon: DollarSign },
    { title: "Support Tickets", value: "8", percentage: "3%", increase: false, icon: Ticket },
  ];

  const actions = [
    { title: "Manage Users", description: "View and manage user accounts", button: "Open Manager", icon: Users },
    { title: "Create Internship", description: "Post new internship opportunities", button: "Create New", icon: Plus },
    { title: "Support Tickets", description: "View and respond to tickets", button: "View Tickets", icon: Ticket },
  ];

  const recentActivities = [
    { title: "New Intern Joined", description: "Sarah Johnson joined Web Development", time: "2h ago", icon: Plus, color: "bg-blue-500" },
    { title: "Project Completed", description: "E-commerce Website Development", time: "5h ago", icon: CheckCircle, color: "bg-green-500" },
    { title: "Training Completed", description: "React Advanced Course Finished", time: "1d ago", icon: GraduationCap, color: "bg-purple-500" },
    { title: "Payment Received", description: "Project milestone payment", time: "1d ago", icon: DollarSign, color: "bg-orange-500" },
  ];

  const supportTickets = [
    { title: "Access Issue", description: "Unable to access training materials", status: "Pending", icon: AlertCircle, color: "bg-yellow-500", badgeColor: "bg-yellow-600" },
    { title: "Technical Issue", description: "Dashboard loading error", status: "High", icon: Bug, color: "bg-red-500", badgeColor: "bg-red-600" },
    { title: "General Inquiry", description: "Project timeline question", status: "New", icon: HelpCircle, color: "bg-blue-500", badgeColor: "bg-blue-600" },
    { title: "Payment Issue", description: "Invoice processing delay", status: "Resolved", icon: CheckCircle, color: "bg-green-500", badgeColor: "bg-green-600" },
  ];

  return (
    <div className="bg-black p-10 min-h-screen flex flex-col items-center gap-10">
      
      {/* First Section - Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl mb-10">
        {stats.map((stat, index) => (
          <div key={index} className="bg-[#111315] text-white p-4 rounded-2xl shadow-lg flex flex-col gap-2 h-[140px]">
            <div className="flex justify-between items-center">
              <h3 className="text-sm">{stat.title}</h3>
              <div className="bg-[#8C52FF] p-2 rounded-full">
                <stat.icon className="text-white w-5 h-5" />
              </div>
            </div>
            <h2 className="text-2xl font-bold">{stat.value}</h2>
            <p className={`text-sm ${stat.increase ? "text-green-400" : "text-red-400"}`}>
              {stat.increase ? "↑" : "↓"} {stat.percentage} from last month
            </p>
          </div>
        ))}
      </div>

      {/* Second Section - Actions Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 w-full max-w-7xl justify-center mb-6 mx-auto">
  {actions.map((action, index) => (
    <div key={index} className="bg-gray-900 text-white p-8 rounded-2xl shadow-lg flex flex-col items-center gap-2 text-center w-full max-w-[400px] h-[250px] mx-auto">
      <div className="bg-purple-600 p-4 rounded-full flex items-center justify-center">
        <action.icon className="text-white w-8 h-8" />
      </div>
      <h3 className="text-xl font-semibold">{action.title}</h3>
      <p className="text-base text-gray-400">{action.description}</p>
      <button className="bg-purple-600 px-6 py-3 rounded-lg text-white text-base hover:bg-purple-700 transition">
        {action.button}
      </button>
    </div>
  ))}
</div>


      {/* Third Section - Recent Activities & Support Tickets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl mb-10">
        {/* Recent Activities */}
        <div className="bg-[#111315] text-white p-6 rounded-2xl shadow-lg w-full">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Recent Activities</h3>
            <a href="#" className="text-[#8C52FF] text-sm">View All</a>
          </div>
          {recentActivities.map((activity, index) => (
            <div key={index} className="flex items-center gap-3 bg-[#202123] p-3 rounded-xl mb-2">
              <div className={`${activity.color} p-2 rounded-full`}>
                <activity.icon className="text-white w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">{activity.title}</h4>
                <p className="text-sm text-gray-400">{activity.description}</p>
              </div>
              <span className="text-xs text-gray-400">{activity.time}</span>
            </div>
          ))}
        </div>

        {/* Support Tickets */}
        <div className="bg-[#111315] text-white p-6 rounded-2xl shadow-lg w-full">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Support Tickets</h3>
            <a href="#" className="text-[#8C52FF] text-sm">View All</a>
          </div>
          {supportTickets.map((ticket, index) => (
            <div key={index} className="flex items-center gap-3 bg-[#202123] p-3 rounded-xl mb-2">
              <div className={`${ticket.color} p-2 rounded-full`}>
                <ticket.icon className="text-white w-5 h-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">{ticket.title}</h4>
                <p className="text-sm text-gray-400">{ticket.description}</p>
              </div>
              <span className={`${ticket.badgeColor} text-xs text-white px-2 py-1 rounded-lg`}>{ticket.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}