"use client";
import React from "react";
import { FaDownload } from "react-icons/fa6";
import { MouseEvent } from "react";
import { TiArrowSync } from "react-icons/ti";
import { FaFileAlt } from "react-icons/fa";



const invoiceData = [
  {
    id: "#INV-2024-001",
    date: "Feb 15, 2024",
    amount: "$899.00",
    status: "Paid",
    statusColor: "#19B02B",
  },
  {
    id: "#INV-2024-002",
    date: "Jan 15, 2024",
    amount: "$899.00",
    status: "Paid",
    statusColor: "#19B02B",
  },
];

export default function Invoice() {

    const handleMouseEnter = (e: MouseEvent<HTMLButtonElement>) => {
      const button = e.currentTarget;
      const ripple = button.querySelector(".ripple") as HTMLElement;
  
      // Center the ripple effect on the button
      ripple.style.left = "10%";
      ripple.style.top = "20%";
      ripple.classList.add("animate-ripple");
    };
  
    const handleMouseLeave = (e: MouseEvent<HTMLButtonElement>) => {
      const button = e.currentTarget;
      const ripple = button.querySelector(".ripple") as HTMLElement;
      ripple.classList.remove("animate-ripple");
    };

  return (
    <div className="bg-black text-white pt-1 lg:px-16 pb-20 md:pl-16 md:pr-16">
      
            <div className="flex flex-wrap mt-10 items-center justify-center lg:justify-between lg:gap-[18rem] gap-[5rem] lg:px-4 ">
              {/* Profile Info Section */}
              <div className="flex items-center gap-4 ">

                <div>
                <p className="text-[24px] font-semibold">Recent Invoices</p>
                </div>
              </div>
      
              {/*  Buttons */}
      
              <div className="flex gap-8 flex-wrap justify-center ">
                <div>
                  <button
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    className="group relative inline-block border-[1px] border-[#8C52FF] hover:bg-[#8C52FF] px-4 py-2 rounded-s-full rounded-e-full transition-all duration-300 overflow-hidden text-[#8C52FF] hover:text-white"
                  >
                    <span className="ripple absolute w-full h-full bg-white/20 rounded-full -translate-x-[80%] -translate-y-[20%] hover:opacity-0 transition-all duration-300"></span>
                    <TiArrowSync className="inline-block mb-1" /> Manage Subscription
                  </button>
                </div>
      
                {/*View Invoices*/}
                <div>
                  <button className="rounded-full border border-[#8C52FF] px-8 py-2 text-start hover:bg-[black] transition-colors duration-300 bg-[#8C52FF]">
                    <FaFileAlt className="inline-block mb-1 text-white" /> View
                    Invoices
                  </button>
                </div>
      
             

              </div>
            </div>

      {/* Table Container */}
      <div className="overflow-x-auto mt-6 pl-2 pr-2">
        <table className="min-w-full table-auto text-sm">
          <thead className="bg-[#252628]"> 
            <tr className="text-center text-white">
              <th className="px-4 py-2">Invoice ID</th>
              <th className="px-4 py-2">Date</th>
              <th className="px-4 py-2">Amount</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.map((invoice, index) => (
              <tr key={index} className="text-center text-white border-t border-[#2d2d2d]">
                <td className="px-4 py-2">{invoice.id}</td>
                <td className="px-4 py-2">{invoice.date}</td>
                <td className="px-4 py-2">{invoice.amount}</td>
                <td className="px-4 py-2">
                  <div
                    className="inline-block rounded-full text-[12px] px-4 py-1"
                    style={{ backgroundColor: invoice.statusColor }}
                  >
                    {invoice.status}
                  </div>
                </td>
                <td className="px-4 py-2 flex justify-center items-center">
                  <FaDownload className="text-[#8C52FF] hover:cursor-pointer text-[18px]" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
