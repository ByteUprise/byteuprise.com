'use client';

import React from 'react';
import { FaMapMarkerAlt, FaBuilding, FaShareAlt, FaHeart, FaBookmark } from 'react-icons/fa';
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";
import ApplyNow from '@/components/Buttons/ApplyNow'
import Link from 'next/link';

const jobListings = [
  {
    title: 'Product Designer',
    department: 'Design',
    location: 'San Francisco, CA',
    labels: ['Full-time', 'Hybrid', 'Mid Level'],
    description: 'Join our design team to create beautiful and intuitive user experiences. You\'ll work closely with product and engineering teams to bring designs to life.'
  },
  {
    title: 'Senior Software Engineer',
    department: 'Engineering',
    location: 'New York, NY',
    labels: ['Full-time', 'Remote', 'Senior Level'],
    description: 'We\'re looking for a Senior Software Engineer to join our growing team. You\'ll be working on our core products and helping to scale our infrastructure.'
  },
  {
    title: 'Product Manager',
    department: 'Product',
    location: 'London, UK',
    labels: ['Full-time', 'Hybrid', 'Mid Level'],
    description: 'We\'re seeking an experienced Product Manager to lead our product initiatives. You\'ll work with cross-functional teams to define and execute product strategy.'
  },
  {
    title: 'Product Designer',
    department: 'Design',
    location: 'San Francisco, CA',
    labels: ['Full-time', 'Hybrid', 'Mid Level'],
    description: 'Join our design team to create beautiful and intuitive user experiences. You\'ll work closely with product and engineering teams to bring designs to life.'
  },
  {
    title: 'Senior Software Engineer',
    department: 'Engineering',
    location: 'New York, NY',
    labels: ['Full-time', 'Remote', 'Senior Level'],
    description: 'We\'re looking for a Senior Software Engineer to join our growing team. You\'ll be working on our core products and helping to scale our infrastructure.'
  },
  {
    title: 'Product Manager',
    department: 'Product',
    location: 'London, UK',
    labels: ['Full-time', 'Hybrid', 'Mid Level'],
    description: 'We\'re seeking an experienced Product Manager to lead our product initiatives. You\'ll work with cross-functional teams to define and execute product strategy.'
  }
];

const skillColors: Record<
    string,
    { bgColor: string; textColor: string }
  > = {
        "Full-time": {bgColor:"bg-red-600", textColor:"text-white"},
        "Hybrid": {bgColor:"bg-green-600", textColor:"text-white"},
        "Mid Level": {bgColor:"bg-yellow-600", textColor:"text-white"},
        "Remote": {bgColor:"bg-blue-600", textColor:"text-white"},
        "Senior Level": {bgColor:"bg-orange-600", textColor:"text-white"},
      };

export default function SearchJob(){
  return (
    <main className='bg-black text-white'>
         <Header />
        <div className='md:flex md:flex-row px-4 md:px-20 py-10 md:py-0'>
          <div className="w-full md:w-[300px] bg-gray-500 rounded-2xl p-6 mb-6 border border-gray-800 border-r-[#8357DA] bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out shadow-lg overflow-hidden mt-[70px] md:mt-[150px]">
            <div className="z-10 text-white mt-5 ml-5">
              <p className='flex flex-row'>
                <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M15.3924 7.69607C15.3677 9.42278 14.8744 10.9398 13.9123 12.2472L18.6115 16.9093C18.8335 17.156 18.9444 17.4396 18.9444 17.7603C18.9444 18.081 18.8335 18.3647 18.6115 18.6113C18.3647 18.8333 18.0811 18.9443 17.7604 18.9443C17.4398 18.9443 17.1561 18.8333 16.9093 18.6113L12.2473 13.9122C10.9399 14.8742 9.42289 15.3676 7.69618 15.3923C5.52546 15.3429 3.71242 14.5906 2.25705 13.1352C0.801686 11.6798 0.0493345 9.86679 0 7.69607C0.0493345 5.52535 0.801686 3.71229 2.25705 2.25688C3.71242 0.801554 5.52546 0.0492249 7.69618 -0.000108719C9.8669 0.0492249 11.68 0.801554 13.1354 2.25688C14.5907 3.71229 15.343 5.52535 15.3924 7.69607ZM7.69618 13.0242C8.6582 13.0242 9.54622 12.7899 10.3602 12.3212C11.1743 11.8525 11.8279 11.1988 12.3212 10.3601C12.7899 9.52145 13.0243 8.63343 13.0243 7.69607C13.0243 6.75872 12.7899 5.8707 12.3212 5.03201C11.8279 4.19332 11.1743 3.53967 10.3602 3.07103C9.54622 2.60231 8.6582 2.36795 7.69618 2.36795C6.73416 2.36795 5.84614 2.60231 5.03212 3.07103C4.2181 3.53967 3.56442 4.19332 3.07107 5.03201C2.60239 5.8707 2.36806 6.75872 2.36806 7.69607C2.36806 8.63343 2.60239 9.52145 3.07107 10.3601C3.56442 11.1988 4.2181 11.8525 5.03212 12.3212C5.84614 12.7899 6.73416 13.0242 7.69618 13.0242Z" fill="white"/>
                </svg>
                <span className='ml-2'>Search For Job...</span>
              </p>
              <br />
              <p>1,429 jobs found</p>
              <br />
              <p className='text-[20px] mb-[10px]'>Location</p>
              <ul className='list-[square] text-[16px] ml-[18px]'>
                <li className="flex items-center">
                  <input type="checkbox" className="w-5 h-5 mr-2" /> New York (342)
                </li>
                <li className="flex items-center">
                  <input type="checkbox" className="w-5 h-5 mr-2" /> San Francisco (256)
                </li>
                <li className="flex items-center">
                  <input type="checkbox" className="w-5 h-5 mr-2" /> London (198)
                </li>
                <li className="flex items-center">
                  <input type="checkbox" className="w-5 h-5 mr-2" /> Remote (143)
                </li>
              </ul>
              <br />
              <p className='text-[20px] mb-[10px]'>Department</p> 
              <ul className='list-[square] text-[16px] ml-[18px]'>
                <li className="flex items-center">
                  <input type="checkbox" className="w-5 h-5 mr-2" /> Engineering (521)
                </li>
                <li className="flex items-center">
                  <input type="checkbox" className="w-5 h-5 mr-2" /> Design (143)
                </li>
                <li className="flex items-center">
                  <input type="checkbox" className="w-5 h-5 mr-2" /> Product (98)
                </li>
              </ul>
              <br />
              <p className='text-[20px] mb-[10px]'>Experience level</p>
              <ul className='list-[square] text-[16px] ml-[18px]'>
                <li className="flex items-center">
                  <input type="checkbox" className="w-5 h-5 mr-2" /> Entry Level (245)
                </li>
                <li className="flex items-center">
                  <input type="checkbox" className="w-5 h-5 mr-2" /> Mid Level (432)
                </li>
                <li className="flex items-center">
                  <input type="checkbox" className="w-5 h-5 mr-2" /> Senior Level (178)
                </li>
              </ul>    
            </div>
          </div>

          <div className="flex flex-col min-h-screen md:pl-6 py-6 mt-[150px]">
            {jobListings.map((job, index) => (
              <div key={index} className="relative w-full bg-black rounded-2xl p-6 mb-6 border border-gray-800 shadow-lg overflow-hidden bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out">
                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-2">
                    <h2 className="text-xl font-bold text-white">{job.title}</h2>
                    <div className="flex gap-3 text-white">
                      <FaShareAlt />
                      <FaHeart />
                      <FaBookmark />
                    </div>
                  </div>
                  <div className="flex items-center text-white text-[15px] mb-2">
                    <FaBuilding className="mr-1 text-[#8357DA]" /> {job.department} &nbsp;&nbsp;
                    <FaMapMarkerAlt className="mr-1 text-[#8357DA]" /> {job.location}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.labels.map((tag, idx) => (
                      <span
                        key={idx}
                        className={`px-3 py-1 rounded text-[12px] ${skillColors[tag]?.bgColor || "bg-gray-700"} ${skillColors[tag]?.textColor || "text-white"}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="text-white text-[20px]">{job.description}</p>
                  <Link href={'/Careers/ApplyNow'}><ApplyNow/></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
        <br /><br /><br />
        <Footer />
    </main>
  );
};