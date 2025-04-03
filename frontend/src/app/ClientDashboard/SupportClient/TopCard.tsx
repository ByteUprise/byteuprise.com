import React from "react";
import Image from "next/image";

export default function TopCard() {
  const data = [
    {
      title: "Active Tickets ",
      count: "12",
      image: "/images/sp-1.png",
    },

    {
      title: "Avg Response Time",
      count: "2.5hour",
      image: "/images/sp-2.png",
    },

    {
      title: "Support Team",
      count: "Available",
      image: "/images/sp-3.png",
    },
  ];

  const SupportTickets = [
    {
      TicketID: "#TK-001",
      Description: "API Integration Issue",
      Status: "In Progress",
      Date: "2024-02-20",
      Action: "/images/sp-4.png",
    },

    {
      TicketID: "#TK-002",
      Description: "Dashboard Loading Error",
      Status: "Resolved",
      Date: "2024-02-19",
      Action: "/images/sp-4.png",
    },

    {
      TicketID: "#TK-003",
      Description: "Payment Gateway Issue",
      Status: "Open",
      Date: "2024-02-18",
      Action: "/images/sp-4.png",
    },

    {
      TicketID: "#TK-004",
      Description: "User Authentication Failed",
      Status: "In Progress",
      Date: "2024-02-17",
      Action: "/images/sp-4.png",
    },

    {
      TicketID: "#TK-005",
      Description: "Mobile App Crash Report",
      Status: "Open",
      Date: "2024-02-27",
      Action: "/images/sp-4.png",
    },

    {
      TicketID: "#TK-006",
      Description: "Database Connection Error",
      Status: "Resolved",
      Date: "2024-02-16",
      Action: "/images/sp-4.png",
    },
  ];

  const RecentTasks = [
    {
      Task: "Update user interface components",
      Status: "In Progress",
    },
    {
      Task: "Implement authentication System",
      Status: "Completed",
    },
    {
      Task: "Design database schema",
      Status: "High Priority",
    },
  ];

  return (
    <div className="bg-black text-white lg:px-14 pb-20 px-4 ">
      <section>
        <h1 className="text-[24px] mb-4 ml-2">Support & Communication</h1>
        <div className="flex flex-wrap justify-center gap-4 items-center">
          {data.map((item, index) => (
            <div
              key={index}
              className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-400 h-auto w-full lg:w-[32%] rounded-[10px] flex justify-start"
            >
              <div className="flex lg:justify-start justify-center items-center px-4 py-4 gap-3">
                <div className="h-[60px] w-[60px] rounded-[10px] flex justify-center items-center mt-1 bg-[#8C52FF]">
                  <Image
                    src={item.image}
                    height={30}
                    width={30}
                    className="h-[30px] w-[30px]"
                    alt="Image"
                  />
                </div>
                <div>
                  <p className="text-[20px] font-bold">{item.title}</p>
                  <p
                    className="text-[24px] font-semibold"
                    style={{
                      color: index === 0 || index === 1 ? "#8C52FF" : "#22C55E",
                    }}
                  >
                    {item.count}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tickets Section */}
      <section className="mt-5">
        <div className="flex flex-wrap  items-center gap-4">
          <div className="bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 rounded-[10px] h-auto w-full lg:w-[65%] mx-auto py-5">
            <h2 className="text-2xl font-bold mb-4 ml-4">Support Tickets</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto">
                <thead>
                  <tr className="text-left border-b border-gray-500">
                    <th className="px-4 py-2">Ticket ID</th>
                    <th className="px-4 py-2">Description</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-4 py-2">Date</th>
                    <th className="px-4 py-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {SupportTickets.map((ticket, index) => (
                    <tr
                      key={index}
                      className={`border-b border-gray-500  ${
                        index === SupportTickets.length - 1
                          ? "last:border-b-0"
                          : ""
                      }`}
                    >
                      <td className="px-4 py-2">{ticket.TicketID}</td>
                      <td className="px-4 py-2">{ticket.Description}</td>
                      <td className="px-4 py-2">
                        <div
                          className="h-auto w-20  rounded-[5px] px-2 py-1"
                          style={{
                            backgroundColor:
                              ticket.Status === "In Progress"
                                ? "#EABB29"
                                : ticket.Status === "Open"
                                ? "#ED1A1A"
                                : "#22C55E",
                          }}
                        >
                          <p className="text-white text-[12px]">
                            {ticket.Status}
                          </p>
                        </div>
                      </td>

                      <td className="px-4 py-2">{ticket.Date}</td>
                      <td className="px-4 py-2">
                        <Image
                          src={ticket.Action}
                          height={20}
                          width={20}
                          className="cursor-pointer"
                          alt="Action"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* DIV 1 */}
          <div className="h-auto w-full lg:w-[32%] bg-custom-gradient-2 hover:bg-custom-gradient border border-gray-500 rounded-[10px] lg:h-[400px] md:h-[400px] sm:h-[300px] px-5 lg:py-5 md:py-5 sm:py-5 py-10 pb-20 relative">
            <h1 className="text-[20px] font-bold">Live Chat</h1>
            <div className="flex justify-center items-center">
              <div className="h-auto w-full lg:w-[80%] py-2 px-2 bg-[#374151] mt-5 rounded-[15px]">
                <p className="text-[14px]">Hello! How can I help you today?</p>
                <p className="text-[12px]">10:30 AM</p>
              </div>
            </div>

            {/* DIV 2 */}

            <div className="flex justify-center items-center">
              <div className="h-auto w-full lg:w-[90%] py-2 px-2 bg-[#8C52FF] mt-5 rounded-[15px]">
                <p className="text-[14px]"> I&apos;m having a issues with the API Integration</p>
                <p className="text-[12px]">10:31 AM</p>
              </div>
            </div>

            {/* INPUT FIELD PART */}

            <div className="flex gap-5 justify-center absolute left-2 bottom-2 w-full">
  {/* Input Field */}
  <div className="h-auto w-[80%] ">
    <input
      placeholder="Type your message"
      className="w-full h-[40px] px-4 rounded-[10px] bg-[#1f2937] text-white focus:outline-none "
    />
  </div>
  
  {/* Send Button */}
  <div className="h-[40px] w-[40px] bg-[#8C52FF] flex justify-center items-center rounded-[10px] mr-2 ">
    <Image
      src="/images/sp-5.png"
      className="h-[20px] w-5"
      height={20}
      width={40}
      alt="Send"
    />
  </div>
</div>

          </div>
        </div>
      </section>

      {/* Recent Task Section */}

      <section>
        <div className="flex justify-center mt-20">
      <div className=" hover:bg-custom-gradient  rounded-[10px] lg:w-[68%] w-full h-auto px-5 lg:h-[300px] lg:py-5 md:py-5 sm:py-5 py-10">
            <div className="flex flex-col w-full">
              <h2 className="text-xl font-semibold mb-4 ">
                Recent Tasks
              </h2>
              {RecentTasks.map((task, index) => (
                <div key={index} className="flex justify-between items-center mb-4">
                  <div className="text-[16px] w-[70%]">{task.Task}</div>
                  <div
                    style={{
                      backgroundColor:
                        index === 0
                          ? "#EAB308"
                          : index === 1
                          ? "#22C55E"
                          : index === 2
                          ? "#EF1C1C"
                          : "#8C52FF",
                    }}
                    className="text-white text-center text-[10px] rounded-[5px] w-[80px] h-auto py-1"
                  >
                    {task.Status}
                  </div>
                </div>
              ))}
            </div>
          </div>
          </div>
      </section>


    </div>
  );
}
