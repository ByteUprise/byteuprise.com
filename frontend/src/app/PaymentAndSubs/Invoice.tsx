import React from "react";
import { FaDownload } from "react-icons/fa6";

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
  return (
    <div className="bg-black text-white pt-1 lg:pl-16 lg:pr-16 pb-20 md:pl-16 md:pr-16">
      <h2 className="text-[32px] font-bold text-center">
        Recent Invoices
      </h2>

      {/* Flex Container that will display Data horizontally on sm and below, vertically on md and lg */}
      <div className="flex sm:flex-row sm:gap-6 gap-4 mt-6 pl-2 pr-2 md:flex-col lg:flex-col">
        {/* Red Box */}
        <div className="bg-[#374151] w-full h-[200px] mt-1 lg:h-[30px] md:h-[30px]">
          <div className="flex lg:justify-around md:justify-around flex-col lg:flex-row md:flex-row text-center">
            <p className="mt-3 lg:mt-0 md:mt-0 text-[16px]">Invoice ID</p>
            <p className="lg:pl-14 mt-3 lg:mt-0 md:mt-0 text-[16px]">Date</p>
            <p className="lg:pl-14 mt-3 lg:mt-0 md:mt-0 text-[16px]">Amount</p>
            <p className="lg:pl-14 mt-3 lg:mt-0 md:mt-0 text-[16px]">Status</p>
            <p className="lg:pl-14 mt-3 lg:mt-0 md:mt-0 text-[16px]">Action</p>
          </div>
        </div>

        {/* Map through invoices */}
        {invoiceData.map((invoice, index) => (
          <div key={index} className="w-full h-[200px] mt-1 lg:h-[30px] md:h-[30px]">
            <div className="flex lg:justify-around md:justify-around flex-col lg:flex-row md:flex-row text-center">
              <p className="mt-5 lg:mt-0 md:mt-0 text-[12px]">{invoice.id}</p>
              <p className="mt-5 lg:mt-0 md:mt-0 text-[12px]">{invoice.date}</p>
              <p className="mt-5 lg:mt-0 md:mt-0 text-[12px]">{invoice.amount}</p>
              <div
                className="mt-3 lg:mt-0 md:mt-0 md:pl-0 rounded-full text-[12px] md:px-10 sm:px-5 w-[50px] h-[20px] ml-8 sm:ml-16 md:ml-0 md:mr-10"
                style={{ backgroundColor: invoice.statusColor }}
              >
                <p className="md:pl-3 text-[12px]">{invoice.status}</p>
              </div>
              <p className="mt-5 lg:mt-0 md:mt-0 md:pl-0 text-center">
                <FaDownload className="text-[#8C52FF] hover:cursor-pointer text-[12px] sm:ml-20 ml-14 lg:ml-0 md:ml-0" />
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
