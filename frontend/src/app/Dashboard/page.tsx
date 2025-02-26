import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import { Card, CardContent } from "./card";
import Progress from "./progress";
import { Button } from "./button";
import { Bell, Settings, Clock, GraduationCap, UserCheck } from "lucide-react";
import { FaFileAlt, FaCalendarAlt, FaUser } from "react-icons/fa";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <div className="flex items-center justify-end w-full mb-8 mt-4 gap-4"></div>

      <div className="flex flex-col items-center min-h-screen bg-black text-white p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 w-full">
        {/* Header Section */}
        <div className="flex items-center justify-end w-full mb-8 gap-4">
          {/* New Application Button */}
          <button className="flex items-center absolute top-40 gap-2 px-4 py-2 text-white border border-gray-500 rounded-full hover:border-white">
            <span className="text-sm">+ New Application</span>
          </button>

          {/* Notification & Settings Icons */}
          <Bell className="text-purple-500 w-6 h-6 cursor-pointer hover:text-purple-400" />
          <Settings className="text-purple-500 w-6 h-6 cursor-pointer hover:text-purple-400" />
        </div>

        {/* Profile Section */}
        <div className="flex flex-col sm:flex-row items-center space-x-0 sm:space-x-4 space-y-4 sm:space-y-0 w-full">
          <img
            src="/path-to-your-photo.jpg"
            alt="Profile"
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full"
          />
          <div className="text-center sm:text-left">
            <h1 className="text-xl sm:text-2xl font-bold">Welcome back, Sarah Johnson</h1>
            <p className="text-gray-400">Student ID: STU0287498</p>
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6 w-full">
          <Card>
            <CardContent className="flex justify-between items-center p-1">
              <div>
                <p className="text-gray-400">Enrolled Internships</p>
                <h2 className="text-2xl font-bold">3</h2>
              </div>
              <GraduationCap size={36} />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex justify-between items-center p-4">
              <div>
                <p className="text-gray-400">Training Programs</p>
                <h2 className="text-2xl font-bold">2</h2>
              </div>
              <UserCheck size={36} />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex justify-between items-center p-4">
              <div>
                <p className="text-gray-400">Pending Applications</p>
                <h2 className="text-2xl font-bold">1</h2>
              </div>
              <Clock size={36} />
            </CardContent>
          </Card>
        </div>

        {/* Progress & Deadlines */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-2 w-full">
          <Card className="md:col-span-2 h-50">
            <CardContent className="px-1">
              <h2 className="font-bold mb-2">Progress Overview</h2>
              <Progress />
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <h2 className="font-bold mb-2">Upcoming Deadlines</h2>
              <div className="text-red-500">Project Presentation - 2 days left</div>
              <div className="text-yellow-500">Design Assessment - 5 days left</div>
              {/* Quick Actions */}
              <div className="flex justify-center items-center min-h-screen bg-black">
                <Card className="bg-gradient-to-r from-black to-purple-900 text-white shadow-lg w-80 p-4 rounded-xl">
                  <h2 className="text-sm font-semibold mb-4">Quick Actions</h2>
                  <div className="flex flex-col gap-3">
                    <Button
                      variant="outline"
                      className="w-full flex items-center gap-2 border-gray-600 text-purple-400 hover:bg-gray-800"
                    >
                      <FaFileAlt />
                      Submit Report
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full flex items-center gap-2 border-gray-600 text-purple-400 hover:bg-gray-800"
                    >
                      <FaCalendarAlt />
                      Schedule Meeting
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full flex items-center gap-2 border-gray-600 text-purple-400 hover:bg-gray-800"
                    >
                      <FaUser />
                      Contact Mentor
                    </Button>
                  </div>
                </Card>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          <Card className="md:col-span-2">
            <CardContent className="p-4">
              <h2 className="font-bold mb-2">Recent Activity</h2>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <span className="text-purple-400">📄</span>
                  <div>
                    <p className="text-white font-medium">
                      Submitted weekly report for Web Development Internship
                    </p>
                    <p className="text-gray-500 text-sm">2 hours ago</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <span className="text-purple-400">🚀</span>
                  <div>
                    <p className="text-white font-medium">
                      Applied for Data Science Internship at DataTech Inc.
                    </p>
                    <p className="text-gray-500 text-sm">Yesterday</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <span className="text-purple-400">🔵</span>
                  <div>
                    <p className="text-white font-medium">
                      Completed Module 3 in UI/UX Design Training
                    </p>
                    <p className="text-gray-500 text-sm">2 days ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}