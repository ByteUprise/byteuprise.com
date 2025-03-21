import { Search, Bell, Settings } from "lucide-react";

export default function Header() {
  return (
    <div className="relative bg-black text-white p-4">
      <div className="flex flex-col md:flex-row items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center mb-4 md:mb-0">
          <img
            src="/images/byte.png"
            alt="ByteUprise Logo"
            className="h-16 mr-2" // Increased logo size
          />
        </div>

        {/* Search Bar */}
        <div className="flex items-center bg-white text-black rounded-full px-4 py-2 w-full md:w-3/4 lg:w-1/2 mr-4">
          <input
            type="text"
            placeholder="Search anything..."
            className="flex-grow bg-transparent outline-none"
          />
          <Search className="text-purple-500 cursor-pointer" />
        </div>

        {/* Icons Section */}
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <Bell className="text-purple-500 cursor-pointer" />
          <Settings className="text-purple-500 cursor-pointer" />
          <div className="w-8 h-8 bg-gray-300 rounded-full overflow-hidden">
            <img src="/images/profile.png" alt="User Avatar" />
          </div>
        </div>
      </div>
    </div>
  );
}