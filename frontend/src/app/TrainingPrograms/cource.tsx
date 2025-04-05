import React from 'react'
import { ImList2 } from "react-icons/im";
import { IoMdVideocam } from "react-icons/io";
import { MdGroups } from "react-icons/md";
import { HiComputerDesktop } from "react-icons/hi2";
import { IoIosGitBranch } from "react-icons/io";
import { IoTime } from "react-icons/io5";
import { AiFillCalendar } from "react-icons/ai";
import { FaUserClock } from "react-icons/fa";
const Cource = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12  mt-8  text-gray-300 ml-12 md:ml-32 ">
          {/* Item 1 */}
          <div className="flex items-center space-x-4">
            <div className="bg-[#8C52FF] p-4  md:p-6 rounded-full">
              <IoMdVideocam className="text-2xl text-white"/>
            </div>
            <div>
              <h4 className="font-bold text-xl">Mode of the Course</h4>
              <p className="text-white text-xl">LIVE + Recordings + Projects</p>
            </div>
          </div>
          {/* Item 2 */}
          <div className="flex items-center space-x-4">
            <div className="bg-[#8C52FF] p-4  md:p-6 rounded-full">
            <ImList2 className="text-2xl text-white"/>
            </div>
            <div>
              <h4 className="font-bold text-xl">No. of Lectures</h4>
              <p className="text-white text-xl">
                120 LIVE lectures + Recordings [Project <br /> Solutions]
              </p>
            </div>
          </div>
          {/* Item 3 */}
          <div className="flex items-center space-x-4">
            <div className="bg-[#8C52FF] p-4  md:p-6 rounded-full">
              <HiComputerDesktop  className="text-2xl text-white"/>
            </div>
            <div>
              <h4 className="font-bold text-xl">Class Recording Provided</h4>
              <p className="text-white text-xl">Yes [HD Quality]</p>
            </div>
          </div>
          {/* Item 4 */}
          <div className="flex items-center space-x-4">
            <div className="bg-[#8C52FF] p-4  md:p-6 rounded-full">
             <MdGroups className="text-2xl text-white"/>
            </div>
            <div>
              <h4 className="font-bold text-xl">Doubt Classes</h4>
              <p className="text-white text-xl">40 Doubt Sessions</p>
            </div>
          </div>
          {/* Item 5 */}
          <div className="flex items-center space-x-4">
          <div className="bg-[#8C52FF] p-4  md:p-6 rounded-full">
              <AiFillCalendar className="text-2xl text-white"/>
            </div>
            <div>
              <h4 className="font-bold text-xl">Course Validity</h4>
              <p className="text-white text-xl">2 Years</p>
            </div>
          </div>
          {/* Item 6 */}
          <div className="flex items-center space-x-4">
            <div className="bg-[#8C52FF] p-4  md:p-6 rounded-full">
             <IoIosGitBranch className="text-2xl text-white"/>
            </div>
            <div>
              <h4 className="font-bold text-xl">Technologies Covered</h4>
              <p className="text-white text-xl">
                HTML, CSS, JavaScript, React, Node.js
              </p>
            </div>
          </div>
          {/* Item 7 */}
          <div className="flex items-center space-x-4">
          <div className="bg-[#8C52FF] p-4  md:p-6 rounded-full">
              <IoMdVideocam className="text-2xl text-white"/>
            </div>
            <div>
              <h4 className="font-bold text-xl">Class Starts On</h4>
              <p className="text-white text-xl">Upcoming 5th date</p>
            </div>
          </div>
          {/* Item 8 */}
          <div className="flex items-center space-x-4">
          <div className="bg-[#8C52FF] p-4  md:p-6 rounded-full">
              <IoTime className="text-2xl text-white"/>
            </div>
            <div>
              <h4 className="font-bold text-xl">Class Schedule</h4>
              <p className="text-white text-xl">
                LIVE [Tuesday, Thursday, Saturday, Sunday]
              </p>
            </div>
          </div>
          {/* Item 9 */}
          <div className="flex items-center space-x-4">
          <div className="bg-[#8C52FF] p-4 md:p-6 rounded-full">
              <FaUserClock className="text-2xl text-white"/>
            </div>
            <div>
              <h4 className="font-bold text-xl">Class Timings</h4>
              <p className="text-white text-xl">7:00pm - 9:30pm</p>
            </div>
          </div>
          {/* Blank Item */}
          <div></div> {/* Blank div to maintain 5x2 grid structure */}
        </div>
  )
}

export default Cource