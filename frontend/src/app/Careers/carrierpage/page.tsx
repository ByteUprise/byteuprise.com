import Link from "next/link";
import React from "react";
import { Search, MapPin } from "lucide-react";
import { FaCode, FaHeadset, FaUsers, FaMobile, FaBullhorn, FaFlask } from "react-icons/fa";
import "./style.css"
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import Image from "next/image";
// Team Categories Data
const categories = [
  { icon: <FaCode size={24} />, title: "Engineering & Tech", description: "Develop the products and tools of the future for billions of users worldwide. Join our innovative engineering teams." },
  { icon: <FaHeadset size={24} />, title: "Sales, Service & Support", description: "Equip businesses with the right tools to help them grow. Be part of our customer success story." },
  { icon: <FaUsers size={24} />, title: "People", description: "Find, grow, and support the people who make our company great. Shape the future of talent." },
  { icon: <FaMobile size={24} />, title: "Consumer Hardware", description: "Make people’s lives better through innovative technology. Create the next generation of devices." },
  { icon: <FaBullhorn size={24} />, title: "Marketing & Communications", description: "Drive brand awareness and tell our story to the world. Create compelling campaigns that resonate with global audiences." },
  { icon: <FaFlask size={24} />, title: "Research & Innovation", description: "Push the boundaries of what’s possible. Explore emerging technologies and shape the future of our products." },
];



export default function Home() {
  return (
 
   <>
   <Header/>
   <div className="bg-white text-gray-900 min-h-screen overflow-x-hidden p-4 ">
       
       {/* ============================== Hero Section ============================== */}
       <div className="flex flex-col md:flex-row items-center gap-6 max-w-6xl mx-auto mt-32">
         <div className="flex-1">
           <h2 className="lg:text-[70px] md:text-[60px] text-[40px] font-bold TEAMS lg:text-start md:text-start text-center">Build <br /><span className="text-gray-900">for everyone</span></h2>
           <p className="my-4 lg:text-start md:text-start text-center lg:text-[24px] md:text-[24px] text-[16px]  ">Find your next job at <span className="TEAMS font-bold">ByteUprise</span></p>
 
           {/* Search Bar */}
           <div className="p-4 rounded-xl my-4 Search mt-8 ">
             <div className="flex flex-col md:flex-row gap-4">
               <Link href="/Careers/SearchJob" className="flex items-center px-6 py-2 rounded-lg w-full md:w-auto ">
                 <Search size={20}  className="TEAMS"/>
                 <span className="ml-2 ">Software Engineer</span>
               </Link>
               <Link href="/Careers/SearchJob" className="flex items-center px-6 py-2 rounded-lg w-full md:w-auto ">
                 <MapPin size={20} className="TEAMS" />
                 <span className="ml-2">Nagpur, Maharashtra</span>
               </Link>
               <Link href="/Careers/SearchJob" className="px-6 py-2 rounded-full text-gray-900 text-center md:text-left TEAMS border-[1px] border-[#8357DA] border-solid   text-2xs   md:mt- hover:bg-[#8357DA] hover:text-white transition-all duration-300  ">Search</Link>
             </div>
           </div>
 
           {/* Popular Searches */}
           <div className="flex flex-wrap  mt-2 text-gray-900">
             <span className="px-2 py-1 rounded-lg">Popular search</span>
             <span className="px-2 py-1 rounded-lg">UI Designer</span>
             <span className="px-2 py-1 rounded-lg">Product Designer</span>
             <span className="px-2 py-1 rounded-lg">UX Researcher</span>
           </div>
         </div>
 
         {/* Hero Image */}
         <div className="flex-1 relative">
           <Image src="/imagesss.png" alt="Job Search" className="w-full h-auto object-cover rounded-xl" width={500} height={500} />
           <div className="absolute top-10 left-10 w-6 h-6 border border-purple-500 rounded-full -ml-[60px]"></div>
           <div className="absolute bottom-10 right-10 w-6 h-6 border border-yellow-500 rounded-full -mb-[100px]"></div>
         </div>
       </div>
 
       {/* ============================== Teams Section ============================== */}
       <div className="text-center text-gray-900 text-2xl pt-8 TEAMS">TEAMS</div>
       <div className="flex flex-col md:flex-row gap-6 max-w-6xl mx-auto py-12">
         <div className="flex-1">
           <Image src="/imagesss 63.png" alt="Team" className="w-full rounded-lg h-auto" width={500} height={500} />
         </div>
         <div className="flex-1 text-gray-900 mt-6">
           <h2 className="text-2xl font-bold">Find your team</h2>
           <ul className="space-y-3 text-lg">
             <li>🔹 Together, we create access to information and build products for everyone.</li>
             <li>🔹 Want to be part of something extraordinary? Find your perfect team match.</li>
             <li>🔹 We believe in fostering an inclusive environment where diverse perspectives drive innovation.</li>
             <li>🔹 Our teams collaborate across the globe, working on challenging projects that make a real impact.</li>
             <li>🔹 Join us in shaping the future of technology and creating solutions that matter.</li>
           </ul>
         </div>
       </div>
 
       {/* ============================== Team Categories Section ============================== */}
       <div className="p-6 flex justify-center items-center">
         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl w-full">
           {categories.map((category, index) => (
             <div key={index} className="p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 buttons TEAMS">
               <div className="flex items-center gap-4 mb-4">
                 <div className="TEAMS">{category.icon}</div>
                 <h3 className="text-lg font-semibold TEAMS">{category.title}</h3>
               </div>
               <p className="text-yellow-50 text-sm ">{category.description}</p>
             </div>
           ))}
         </div>
       </div>
 
       {/* ============================== View All Teams Button ============================== */}
       <div className="flex justify-center py-4 -mt-[50px]">
         <button className="border-[1.5px] border-[#8357DA] border-solid rounded-full text-[#8357DA] px-5 text-2xs py-2  md:mt-16 hover:bg-[#8357DA] hover:text-white transition-all duration-300 text-center mt-10"
         >
           View all teams →
         </button>
       </div>
 
      
 
       {/* ============================== Image Grid Section ============================== */}
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4 max-w-6xl mx-auto mt-8">
         <Image src="/Gr (8).png" alt="" className="w-full rounded-lg shadow-lg h-auto" width={500} height={500} />
         <Image src="/Gr (9).png" alt="" className="w-full rounded-lg shadow-lg h-auto" width={500} height={500} />
         <Image src="/Gr (10).png" alt="" className="w-full rounded-lg shadow-lg h-auto"  width={500} height={500}/>
         <Image src="/Gr (11).png" alt="" className="w-full rounded-lg shadow-lg h-auto" width={500} height={500}/>
       </div>

     </div>
   
   <Footer/>
   </>
  );
}
