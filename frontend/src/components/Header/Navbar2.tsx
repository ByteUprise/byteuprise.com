import { FC } from 'react';

interface WebPackage {
 id: number;
 title: string;
 icon: string;
 description: string;
}

interface Service {
 id: number;
 icon: string;
 title: string;
}

const Navbar2: FC = () => {
 const webPackages: WebPackage[] = [
   {
     id: 1,
     title: "Starter Web Package",
     icon: "/icon/Group 18.png",
     description: "Ideal for small businesses with custom homepages, SEO, and mobile design.",
   },
   {
     id: 2, 
     title: "Business Web Package",
     icon: "/icon/Vector-2.png",
     description: "Comprehensive site for growing business: multi-pages, SEO, analytics, and lead forms.",
   },
   {
     id: 3,
     title: "Enterprise Web Package", 
     icon: "/icon/Group 19.png",
     description: "Scalable solution for large organizations custom design, APIs, e-commerce, SEO, security.",
   },
 ];

 const services1: Service[] = [
   { id: 1, icon: "/icon/Group-1.png", title: "UI/UX Design" },
   { id: 2, icon: "/icon/Group.png", title: "Web Application Development" },
   { id: 3, icon: "/icon/Group 20-1.png", title: "Mobile Application Development" },
   { id: 4, icon: "/icon/34 ecommerce 2.png", title: "E-Commerce Solutions" },
   { id: 5, icon: "/icon/Group 17-1.png", title: "Custom Software Development" },
   { id: 6, icon: "/icon/Group 24.png", title: "Digital Marketing & SEO" },
   { id: 7, icon: "/icon/Layer 2.png", title: "DevOPs Services" },
   { id: 8, icon: "/icon/Vector-1.png", title: "Cloud Solutions & Hosting" },
 ];

 const services2: Service[] = [
   { id: 1, icon: "/icon/Group.png", title: "API Development & Integration" },
   { id: 2, icon: "/icon/Group-2.png", title: "Cybersecurity Services" },
   { id: 3, icon: "/icon/Vector-3.png", title: "Data Analytics & Power BI" },
   { id: 4, icon: "/icon/Layer 2-2.png", title: "Machine Learning & AI Solutions" },
   { id: 5, icon: "/icon/Group 21.png", title: "Blockchain Development" },
   { id: 6, icon: "/icon/Group-2.png", title: "IT Support & Maintenance" },
   { id: 7, icon: "/icon/Vector-4.png", title: "Consulting Services" },
   { id: 8, icon: "/icon/Vector-5.png", title: "Cloud Solutions & Hosting" },
 ];

 return (
   <div className="inline-block group py-5">
     <span className="group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
       Services We Provide
     </span>{" "}
     <img
        src="/icon/Expand Arrow.png"
        className="inline-block w-4 group-hover:-rotate-180 duration-300"
        alt=""
      />
     <div className="absolute max-w-screen overflow-x-hidden min-h-[80vh] left-0 top-[100%] border-b-[1px] border-t-[1px] border-[#8C52FF] roboto-regular bg-[#202020] hidden group-hover:block hover:block text-[#bbbb] px-12">
       <h2 className="py-5 font-bold text-3xl text-white">
         Services We Provide
       </h2>
       <div className="flex justify-start w-full">
         <div className="w-1/3 pe-16">
           <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
             Website Development Package
           </h3>
           {webPackages.map((item) => (
             <div key={item.id} className="cursor-pointer">
               <h2 className="text-[1.5rem] hover:text-[#8C52FF]">
                 <span className="inline-block">
                   <img className="w-4" src={item.icon} alt={item.title} />
                 </span>{" "}
                 {item.title}
               </h2>
               <p className="roboto-regular text-[11px] ps-7 pb-2 leading-4">
                 {item.description}
               </p>
             </div>
           ))}
         </div>
         <div className="w-fit pe-16">
           <h3 className="uppercase text-[#8C52FF] text-lg pb-1">Services</h3>
           <div>
             {services1.map((item) => (
               <div key={item.id} className="cursor-pointer pb-3">
                 <h2 className="text-[1.5rem] hover:text-[#8C52FF]">
                   <span className="inline-block">
                     <img className="w-4" src={item.icon} alt={item.title} />
                   </span>{" "}
                   {item.title}
                 </h2>
               </div>
             ))}
           </div>
         </div>

         <div className="w-fit pe-16">
           <h3 className="uppercase text-[#8C52FF] text-lg pb-1">Services</h3>
           <div>
             {services2.map((item) => (
               <div key={item.id} className="cursor-pointer pb-3">
                 <h2 className="text-[1.5rem] hover:text-[#8C52FF]">
                   <span className="inline-block">
                     <img className="w-4" src={item.icon} alt={item.title} />
                   </span>{" "}
                   {item.title}
                 </h2>
               </div>
             ))}
           </div>
         </div>
       </div>
     </div>
   </div>
 );
};

export default Navbar2;