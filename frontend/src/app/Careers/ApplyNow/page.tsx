
import { FaBookmark, FaShareAlt, FaCheck, FaStar,FaCheckCircle,FaBuilding, FaMapMarkerAlt,FaBriefcase } from "react-icons/fa";
import Header from '@/components/Header/Header'
import Footer from '@/components/footer'
import ApplyNow from '@/components/Buttons/ApplyNow'


export default function JobPosting() {
  return (
    <section className="bg-black text-white">
    <Header/>
    <main className="min-h-screen flex justify-center items-center bg-black p-6  mb-[100px]">
       
      <div className="max-w-6xl w-full text-white p-6 rounded-lg border border-gray-700  mt-[100px]">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-bold">Senior UX Designer, Byteuprise Ads</h1>
          <div className="flex gap-4 text-gray-400">
            <FaShareAlt size={20} className="cursor-pointer text-white" />
            <FaBookmark size={20} className="cursor-pointer text-white" />
          </div>
        </div>
        <p className="text-white text-[18px] md:flex md:items-center gap-2 mt-[15px] md:ml-[5px]"> <FaBuilding className="text-[#8357DA]" /> Byteuprise <FaMapMarkerAlt className="text-[#8357DA]" /> Bengaluru, Karnataka, India <FaBriefcase className="text-[#8357DA]" /> Mid-Senior Level</p>


         <ApplyNow />

        <section className="mt-6">

          <h2 className="text-2xl font-semibold mt-[50px]">Minimum qualifications:</h2>
          <ul className="pl-5 text-white text-[18px] space-y-2 mt-[20px]">
            <li className="flex items-center gap-2"><FaCheck className="text-[#8357DA]  " /> Bachelor&apos;s degree or equivalent practical experience.</li>
            <li className="flex items-center gap-2"><FaCheck className="text-[#8357DA] " /> 6 years of experience in product design or UX design.</li>
            <li className="flex items-center gap-2"><FaCheck className="text-[#8357DA] " /> Include a portfolio, website, or any other relevant link to your work in your resume (providing a viewable link and/or access instructions).</li>
          </ul>
        </section>

        <section className="mt-[50px]">
          <h2 className="text-2xl font-semibold">Preferred qualifications:</h2>
          <ul className="pl-5 text-white space-y-2 text-[18px] mt-[20px]">
          <li className="flex items-center gap-2"><FaStar className="text-[#8357DA] " /> Master&apos;s degree in Design, Human-Computer Interaction, Computer Science, a related field, or equivalent practical experience.</li>
            <li className="flex items-center gap-2"><FaStar className="text-[#8357DA]" /> 8 years of experience in product design or UX.</li>
            <li className="flex items-center gap-2"><FaStar className="text-[#8357DA] " /> 3 years of experience working in a cross-functional organization.</li>
            <li className="flex items-center gap-2"><FaStar className="text-[#8357DA] " /> 2 years of experience leading design projects.</li>
            <li className="flex items-center gap-2"><FaStar className="text-[#8357DA] " /> 1 year of experience working with executive leaders.</li>
          </ul>
        </section>

        <section className="mt-[50px]">
          <h2 className="text-2xl font-semibold">About the job</h2>
          <p className="text-white text-[18px] mt-[20px]">
          At Byteuprise, we follow a simple but vital premise: &quot;Focus on the user and all else will follow.&quot; Byteuprise&apos;s
            Interaction Designers take complex tasks and make them intuitive and easy-to-use for billions of people around
            the globe. Throughout the design process from creating user flows and wireframes to building user interface
            mockups and prototypes you&apos;ll envision how people will experience our products, and bring that vision to life in
            a way that feels inspired, refined, and even magical.
          </p>
        </section>

        <section className="mt-[50px]">
          <h2 className="text-2xl font-semibold">Responsibilities</h2>
          <ul className="pl-5 text-white space-y-2 text-[18px] mt-[20px]">
          <li className="flex items-center gap-2"><FaCheckCircle className="text-[#8357DA] " /> Lead the design of innovative user experiences for Google Ads products and features.</li>
            <li className="flex items-center gap-2"><FaCheckCircle className="text-[#8357DA] " /> Collaborate with cross-functional teams including product managers, engineers, and researchers.</li>
            <li className="flex items-center gap-2"><FaCheckCircle className="text-[#8357DA] " /> Create user flows, wireframes, prototypes, and high-fidelity designs.</li>
            <li className="flex items-center gap-2"><FaCheckCircle className="text-[#8357DA] " /> Conduct and participate in design reviews and user research sessions.</li>
            <li className="flex items-center gap-2"><FaCheckCircle className="text-[#8357DA] " /> Mentor junior designers and contribute to the design system.</li>
          </ul>
        </section>
      </div>
      
    </main>
    <Footer/>
    </section>
  );
}

