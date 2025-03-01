// import { GraduationCap, Briefcase, DollarSign, Ticket } from "lucide-react";

// export default function Cardss() {
//   const stats = [
//     { title: "Active Internships", value: "24", percentage: "12%", increase: true, icon: GraduationCap },
//     { title: "Active Projects", value: "15", percentage: "8%", increase: true, icon: Briefcase },
//     { title: "Total Revenue", value: "$52,000", percentage: "15%", increase: true, icon: DollarSign },
//     { title: "Support Tickets", value: "8", percentage: "3%", increase: false, icon: Ticket },
//   ];

//   return (
//     <div className="flex gap-4 bg-gray-900 p-10 min-h-screen justify-center">
//       {stats.map((stat, index) => (
//         <div key={index} className="bg-black text-white p-4 rounded-2xl shadow-lg w-64 flex flex-col gap-2">
//           <div className="flex justify-between items-center">
//             <h3 className="text-sm">{stat.title}</h3>
//             <div className="bg-purple-600 p-2 rounded-full">
//               <stat.icon className="text-white w-5 h-5" />
//             </div>
//           </div>
//           <h2 className="text-2xl font-bold">{stat.value}</h2>
//           <p className={`text-sm ${stat.increase ? "text-green-400" : "text-red-400"}`}>
//             {stat.increase ? "↑" : "↓"} {stat.percentage} from last month
//           </p>
//         </div>
//       ))}
//     </div>
//   );
// }
