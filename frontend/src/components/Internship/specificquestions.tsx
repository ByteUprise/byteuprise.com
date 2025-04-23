"use client"
import React from "react";
import Link from "next/link";
import { useState } from "react";

const specificQuestion = [
    {
      que: "Send us your inquiries",
      ans: (
        <div className="text-white">
          
          <div className="flex flex-col justify-center gap-4">
            <div>
              <label className="text-white text-[16px]  md:text-[20px]" htmlFor="fname">
                {" "}
                First name
              </label>
              <input
                type="text"
                name="fname"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-whitetext-[16px]  md:text-[20px]" htmlFor="lname">
                {" "}
                Last name
              </label>
              <input
                type="text"
                name="lname"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-[16px]  md:text-[20px]" htmlFor="email">
                Email address
              </label>
              <input
                type="text"
                name="email"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-[16px]  md:text-[20px]]" htmlFor="country">
                Country region
              </label>
              <input
                type="text"
                name="country"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-[16px]  md:text-[20px]" htmlFor="help">
                How can help you?
              </label>
              <input
                type="text"
                name="help"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
            <button className="bg-[#8C52FF] text-white text-[14px] md:text-[18px] font-bold py-2 px-4  rounded-full">
                Apply Now
                </button>
            </div>
          </div>
        </div>
      ),
    },
    {
      que: "Explore Internship Domains",
      ans: (
        <div className="pr-20">
          <h1 className="text-white font-bold text-[20px] md:text-[30px]">
            want to look at current job listings
          </h1>
          <Link href="" className="">
            <span className="text-blue font-u">
              SEARCH JOB AND SUBMIT YOUR RESUME
            </span>
          </Link>
          <h1 className="text-white font-bold text-[16px] md:text-[24px]">Send us an Email to</h1>
          <p className="text-[16px] md:text-[20px]">internship@byteuprise.com  or service@byteuprise.com
          </p>
          <p className="text-white">
            Please complete all fields below so that we are respond to enqery
          </p>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-white text-[16px]  md:text-[20px]" htmlFor="fname">
                {" "}
                First name
              </label>
              <input
                type="text"
                name="fname"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-[16px]  md:text-[20px]" htmlFor="lname">
                {" "}
                Last name
              </label>
              <input
                type="text"
                name="lname"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-[16px]  md:text-[20px]" htmlFor="email">
                Email address
              </label>
              <input
                type="text"
                name="email"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-[16px]  md:text-[20px]" htmlFor="country">
                Country region
              </label>
              <input
                type="text"
                name="country"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-[16px]  md:text-[20px]" htmlFor="help">
                How can help you?
              </label>
              <input
                type="text"
                name="help"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
            <button className="bg-[#8C52FF] text-white text-[14px] md:text-[18px] font-bold py-2 px-4  rounded-full">
               Submit
                </button>
            </div>
          </div>
        </div>
      ),
    },
    {
      que: "For Job Seekers",
      ans: (
        <div className="pr-20">
          <h1 className="text-white font-bold text-[24px] md:text-[30px]">
            want to look at current job listings
          </h1>
          <Link href="" className="">
            <span className="text-blue font-u">
              SEARCH JOB AND SUBMIT YOUR RESUME
            </span>
          </Link>
          <p className="text-[16px] md:text-[20px]"> ByteUprise seeks a diverse range of professionals to deliver specialized capabilities and innovative solutions to clients across various industries
          </p>
          <h1 className="text-white font-bold text-[16px] md:text-[24px]">Send us an Email to</h1>
          <p className="text-[16px] md:text-[20px]">internship@byteuprise.com  or service@byteuprise.com
          </p>
          <p className="text-white text-[16px]">
            Please complete all fields below so that we are respond to enqery
          </p>
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-white text-[16px] md:text-[20px]" htmlFor="fname">
                First name
              </label>
              <input
                type="text"
                name="fname"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-[16px] md:text-[20px]" htmlFor="lname">
                Last name
              </label>
              <input
                type="text"
                name="lname"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-[16px] md:text-[20px]" htmlFor="email">
                Email address
              </label>
              <input
                type="text"
                name="email"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-[16px] md:text-[20px]" htmlFor="country">
                Country region
              </label>
              <input
                type="text"
                name="country"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
              <label className="text-white text-[16px] md:text-[20px]" htmlFor="help">
                How can help you?
              </label>
              <input
                type="text"
                name="help"
                className="bg-black border-white border-2 w-full p-2"
              ></input>
            </div>
            <div>
            <button className="bg-[#8C52FF] text-white text-[14px] md:text-[18px] font-bold py-2 px-4  rounded-full">
               Submit
                </button>
            </div>
          </div>
        </div>
      ),
    },
    {
      que: "News and Media Updates",
      ans: (
        <div>
          <h1 className="text-white font-bold text-[18px] md:text-[24px] pb-6 border-b-2 border-solid border-white">
            Media Contacts
          </h1>
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="">
              <h2 className="text-white font-bold text-[18px] md:text-[24px] p-6">
                ByteUprise corporate communications and media relations
              </h2>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="border-2 border-white p-4 rounded-xl">
                  <h1 className="text-white text-[16px] md:text-[20px] font-bold">ByteUprise Media Team</h1>
                  <p className="text-white text-[16px] md:text-[20px]"> media@byteuprise.com
                  </p>
                </div>
                <div className="border-2 border-white p-4 rounded-xl">
                  <h1 className="text-white text-[16px] md:text-[20px]font-bold">ByteUprise news Team</h1>
                  <p className="text-white text-[16px] md:text-[20px]">news@byteuprise.com
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-white font-bold text-[18px] md:text-[24px] md:mt-16">New Queries</h2>
              <div className="border-2 border-white p-4 rounded-xl">
                <h1 className="text-white text-[16px] md:text-[20px] font-bold">ByteUprise Media Team</h1>
                <p className="text-white text-[16px] md:text-[20px]">media@byteuprise.com</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

const SpecificQue=()=>{
 const [rotations, setRotations] = useState([false, false, false,false]);
 
  
   const handleClick = (index:number) => {
     const newRotations = [...rotations];
     newRotations[index] = !newRotations[index]; 
     setRotations(newRotations);
   };
    return(
      <section className="px-[20px] md:px-[105px] py-20">
      <h1 className="text-white text-center lg:text-[60px] md:text-[60px] text-[32px]  font-bold mb-16 font-Neue Montreal">
        For specific questions, get in touch below
      </h1>
      {specificQuestion.map((item, index) => (
        <div key={index} className="mb-6">
          <details className="group border-2 border-[#8C52FF] bg-black">
            <summary className="flex justify-between items-center w-full p-4 md:p-6 cursor-pointer list-none bg-gray" onClick={()=>handleClick(index)}>
              <span className={` font-[FK Grotesk Neue Trial] font-semibold text-[16px] md:text-xl ml-6 ${rotations[index]?'text-[#8C52FF]': 'text-white'}`}>
                {item.que}
              </span>
              <svg
                width="24"
                height="14"
                viewBox="0 0 24 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`${rotations[index]? 'rotate-180' : 'rotate-0'}`}
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M23.5227 2.96689L13.1523 13.3373C12.5159 13.9737 11.4841 13.9737 10.8477 13.3373L0.477287 2.96689C-0.159096 2.33051 -0.159096 1.29873 0.477287 0.662344C1.11367 0.025962 2.14545 0.025962 2.78183 0.662344L12 9.88052L21.2182 0.662345C21.8546 0.0259629 22.8863 0.0259629 23.5227 0.662345C24.1591 1.29873 24.1591 2.33051 23.5227 2.96689Z"
                  fill="white"
                />
              </svg>
            </summary>
            <div className="p-4 bg-black border-t border-blue-500">
              {item.ans}
            </div>
          </details>
        </div>
      ))}
    </section>
    )};

export default SpecificQue;