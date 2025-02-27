import Image from "next/image";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import { Card, CardContent } from "./card";
import Progress from "./progress";
import { Button } from "./button";
import { Briefcase, GraduationCap, Clock, FileText, Calendar, User } from "lucide-react";



// import { Briefcase, GraduationCap, Clock } from "lucide-react";



export default function Dashboard() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <div className="flex flex-col items-center min-h-screen bg-black text-white p-4 sm:p-6 md:p-8 lg:p-10 xl:p-12 w-full">
        {/* Header Section */}
     
        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6 w-full">
      <Card>
        <CardContent className="flex justify-between items-center p-4">
          <div>
            <p className="text-white">Enrolled Internships</p>
            <h2 className="text-2xl font-bold">3</h2>
          </div>
          <div className="bg-purple-600 p-3 rounded-full">
            <Briefcase size={32} className="text-white" />
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="flex justify-between items-center p-4">
          <div>
            <p className="text-white">Training Programs</p>
            <h2 className="text-2xl font-bold">2</h2>
          </div>
          <div className="bg-purple-600 p-3 rounded-full">
            <GraduationCap size={32} className="text-white" />
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="flex justify-between items-center p-4">
          <div>
            <p className="text-white">Pending Applications</p>
            <h2 className="text-2xl font-bold">1</h2>
          </div>
          <div className="bg-purple-600 p-3 rounded-full">
            <Clock size={32} className="text-white" />
          </div>
        </CardContent>
      </Card>
    </div>

        {/* Progress & Deadlines */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          <Card className="md:col-span-2">
            <CardContent className="px-4">
              <h2 className="font-bold mb-2"></h2>
              <Progress />
            </CardContent>
          </Card>
          <Card>
          
          <Card>
        <CardContent className="p-4">
          <h2 className="text-xl font-semibold text-white mb-4">Upcoming Deadlines</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-white">Project Presentation</p>
                <span className="text-gray-400 text-sm">Web Development Internship</span>
              </div>
              <span className="text-red-500 text-sm">2 days left</span>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-white">Design Assessment</p>
                <span className="text-gray-400 text-sm">UI/UX Training</span>
              </div>
              <span className="text-yellow-500 text-sm">5 days left</span>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Quick Actions Section */}
      <Card>
        <CardContent className="p-4">
          <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-center gap-2 p-3 bg-purple-600 rounded-lg text-white">
              <FileText size={20} /> Submit Report
            </button>
            <button className="w-full flex items-center justify-center gap-2 p-3 bg-purple-600 rounded-lg text-white">
              <Calendar size={20} /> Schedule Meeting
            </button>
            <button className="w-full flex items-center justify-center gap-2 p-3 bg-purple-600 rounded-lg text-white">
              <User size={20} /> Contact Mentor
            </button>
          </div>
        </CardContent>
      </Card>
          </Card>
        </div>

        {/* Recent Activity & Quick Actions */}
       
      </div>
      <Footer />
    </div>
  );
}
