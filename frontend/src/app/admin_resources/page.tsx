"use client"

import { ReactNode, ButtonHTMLAttributes } from "react"
import {
  ChevronRight,
  ExternalLink,
  FileText,
  Trash2,
  Upload,
  // Users,
  Video,
} from "lucide-react"
import Head from '../admin_payment/head'; // Import the Head component
import Navigation from '../admin_payment/navigation'; // Import the Navigation component

// Simplified Button component
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children: ReactNode;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = ({ className = "", children, variant = "default", size = "default", ...props }: ButtonProps) => {
  const baseStyles =
    "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
  const variants = {
    default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
    outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
    ghost: "hover:bg-accent hover:text-accent-foreground",
  }
  const sizes = {
    default: "h-9 px-4 py-2",
    sm: "h-8 rounded-md px-3 text-xs",
    lg: "h-10 rounded-md px-8",
    icon: "h-9 w-9",
  }

  return (
    <button className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  )
}

export default function ResourcesDashboard() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Head and Navigation */}
      <Head />
      <Navigation />

      {/* Main Content */}
      <main className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 text-white p-4 rounded-2xl shadow-lg flex items-center">
            <div className=" p-3 rounded-lg mr-4">
              <img src="/images/resource.png" alt="File Text Icon" className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm text-gray-300">Total Resources</div>
              <div className="text-2xl font-bold">1,445</div>
            </div>
          </div>

          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 text-white p-4 rounded-2xl shadow-lg flex items-center">
            <div className=" p-3 rounded-lg mr-4">
              <img src="/images/active.png" alt="Video Icon" className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm text-gray-300">Active Webinars</div>
              <div className="text-2xl font-bold">10</div>
            </div>
          </div>

          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 text-white p-4 rounded-2xl shadow-lg flex items-center">
            <div className=" p-3 rounded-lg mr-4">
              <img src="/images/uplo.png" alt="Upload Icon" className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm text-gray-300">Recent Uploads</div>
              <div className="text-2xl font-bold">40</div>
            </div>
          </div>

          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 text-white p-4 rounded-2xl shadow-lg flex items-center">
            <div className=" p-3 rounded-lg mr-4">
              <img src="/images/usr.png" alt="Users Icon" className="h-6 w-6" />
            </div>
            <div>
              <div className="text-sm text-gray-300">Total Users</div>
              <div className="text-2xl font-bold">5,678</div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-8">
          <Button className="bg-purple-900 hover:bg-purple-800 text-white border border-purple-700 rounded-full">
            <Upload className="h-4 w-4 mr-2" />
            Upload Resources
          </Button>
          <Button variant="outline" className="border-purple-700 text-purple-400 rounded-full hover:bg-purple-900/20">
            <ExternalLink className="h-4 w-4 mr-2" />
            Manage Blogs
          </Button>
        </div>

        {/* Resources Table */}
        <div className="mb-8">
          <h2 className="text-xl font-bold mb-4">Resources</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left py-3 text-xs font-medium text-gray-400">TITLE</th>
                  <th className="text-left py-3 text-xs font-medium text-gray-400">TYPE</th>
                  <th className="text-right py-3 text-xs font-medium text-gray-400">ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-800">
                  <td className="py-4">
                    <div className="flex items-center">
                      <div className="bg-red-600 p-2 rounded mr-3">
                        <FileText className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <div className="font-medium">Getting Started Guide</div>
                        <div className="text-xs text-gray-400">15.2 MB</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">E-book</td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-500">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
                <tr className="border-b border-zinc-800">
                  <td className="py-4">
                    <div className="flex items-center">
                      <div className="bg-purple-600 p-2 rounded mr-3">
                        <Video className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <div className="font-medium">Advanced Tutorial</div>
                        <div className="text-xs text-gray-400">245 MB</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">Video</td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-500">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex justify-end mt-4 gap-2">
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-purple-700 text-purple-400 hover:bg-purple-900/20"
            >
              Previous <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-purple-700 text-purple-400 hover:bg-purple-900/20"
            >
              Next <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>

        {/* Blog Posts Table */}
        <div>
          <h2 className="text-xl font-bold mb-4">Blog Posts</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left py-3 text-xs font-medium text-gray-400">TITLE</th>
                  <th className="text-left py-3 text-xs font-medium text-gray-400">AUTHOR</th>
                  <th className="text-left py-3 text-xs font-medium text-gray-400">STATUS</th>
                  <th className="text-right py-3 text-xs font-medium text-gray-400">ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-800">
                  <td className="py-4">10 Tips for Better UX Design</td>
                  <td className="py-4">Sarah Johnson</td>
                  <td className="py-4">
                    <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded">Published</span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-500">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
                <tr className="border-b border-zinc-800">
                  <td className="py-4">The Future of Web Development</td>
                  <td className="py-4">Mike Chen</td>
                  <td className="py-4">
                    <span className="bg-yellow-500/20 text-yellow-400 text-xs px-2 py-1 rounded">Draft</span>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-500">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex justify-end mt-4 gap-2">
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-purple-700 text-purple-400 hover:bg-purple-900/20"
            >
              Previous <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-purple-700 text-purple-400 hover:bg-purple-900/20"
            >
              Next <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}