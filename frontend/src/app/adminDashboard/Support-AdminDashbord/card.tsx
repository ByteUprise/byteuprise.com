"use client";
import React, { useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { Calendar } from "lucide-react";

const tickets = [
  {
    id: "#TK-2024-001",
    subject: "Login Issue",
    status: "In Progress",
    priority: "High",
    created: "2024-01-20",
    assignedTo: "John Smith",
  },
  {
    id: "#TK-2024-002",
    subject: "Payment Failed",
    status: "Open",
    priority: "Medium",
    created: "2024-01-19",
    assignedTo: "Sarah Johnson",
  },
  {
    id: "#TK-2024-003",
    subject: "Server Downtime",
    status: "Critical",
    priority: "High",
    created: "2024-01-18",
    assignedTo: "Mike Wilson",
  },
  {
    id: "#TK-2024-004",
    subject: "Database Backup Issue",
    status: "In Progress",
    priority: "Medium",
    created: "2024-01-17",
    assignedTo: "Emma Davis",
  },
  {
    id: "#TK-2024-005",
    subject: "UI Bug Report",
    status: "Open",
    priority: "Low",
    created: "2024-01-16",
    assignedTo: "Alex Brown",
  },
];

export default function TicketTable() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 2;

  return (
    <div className="p-4 bg-[#1E1E1E] text-white rounded-lg">
      {/* Filter Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <select className="bg-[#4B5563] p-2 rounded text-white outline-none">
          <option>All Status</option>
        </select>
        <select className="bg-[#4B5563] p-2 rounded text-white outline-none">
          <option>All Priority</option>
        </select>
        <div className="flex items-center bg-[#4B5563] p-2 rounded">
          <input type="text" placeholder="-/-/-" className="bg-transparent outline-none flex-1" />
          <Calendar className="text-gray-400" size={18} />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-[#2A2A2A]">
              {["Ticket ID", "Subject", "Status", "Priority", "Created", "Assigned To", "Edit"].map((header, i) => (
                <th key={i} className="p-3 text-left">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tickets.map((ticket, index) => (
              <tr key={index} className="border-b border-[#333]">
                <td className="p-3">{ticket.id}</td>
                <td className="p-3">{ticket.subject}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs font-bold ${
                      ticket.status === "In Progress"
                        ? "bg-yellow-500 text-black"
                        : ticket.status === "Open"
                        ? "bg-green-500 text-black"
                        : "bg-red-600 text-white"
                    }`}
                  >
                    {ticket.status}
                  </span>
                </td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-xs font-bold ${
                      ticket.priority === "High"
                        ? "bg-red-500 text-white"
                        : ticket.priority === "Medium"
                        ? "bg-yellow-500 text-black"
                        : "bg-green-500 text-black"
                    }`}
                  >
                    {ticket.priority}
                  </span>
                </td>
                <td className="p-3">{ticket.created}</td>
                <td className="p-3">{ticket.assignedTo}</td>
                <td className="p-3">
                  <FaRegEdit className="text-[#8C52FF] cursor-pointer" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4">
        <span>Showing 1 to 10 of 20 results</span>
        <div className="flex items-center space-x-2">
          <button
            className={`px-3 py-1 border rounded ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-700"}`}
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          >
            &lt;
          </button>
          <button className="px-3 py-1 bg-[#8C52FF] rounded">1</button>
          <button className="px-3 py-1 border rounded hover:bg-gray-700" onClick={() => setCurrentPage(2)}>2</button>
          <button
            className={`px-3 py-1 border rounded ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-700"}`}
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
          >
            &gt;
          </button>
        </div>
      </div>
    </div>
  );
}
