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
      <h2 className="text-[32px] font-bold text-center">Recent Invoices</h2>

      {/* Table Container */}
      <div className="overflow-x-auto mt-6 pl-2 pr-2">
        <table className="min-w-full table-auto text-sm">
          <thead className="bg-[#374151]"> 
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
