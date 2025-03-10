import Header from '@/components/Header/Header'
import React from 'react'
import Image from 'next/image'
import {
    FaSearch,
    FaRocket,
  } from "react-icons/fa";
  import { IoExtensionPuzzleOutline } from "react-icons/io5";
  import { FaHandshake } from "react-icons/fa";
import Footer from '@/components/footer';
const pillars = [
  {
    title: "Dig Deeper",
    description:
      "We delve deep into understanding the intricacies of our work and always strive for excellence.",
    icon: <FaSearch />, // React Icon component
  },
  {
    title: "Leap Further",
    description:
      "Innovation is at our core; we challenge norms to achieve greater possibilities.",
    icon: <FaRocket />, // React Icon component
  },
  {
    title: "Stand Together",
    description:
      "Teamwork makes the dream work. Together, we achieve the extraordinary.",
    icon: <FaHandshake />, // React Icon component
  },
  {
    title: "Stay Clever",
    description:
      "Adaptability and clever thinking keep us ahead of the curve in everything we do.",
    icon: <IoExtensionPuzzleOutline />, // React Icon component
  },
];
const values = [
    {
      title: "Individuality",
      description:
        "At ByteUprise, we value and celebrate uniqueness as integral to our identity.",
      image: "/blue-white-crystal-textured-background_53876-86340.jpg", // Corrected path for the image
    },
    {
      title: "Curiosity",
      description:
        "Our spirit pushes for discovery, guiding every ByteUprise innovation.",
      image: "/blue-white-crystal-textured-background_53876-86340.jpg", // Corrected path for the image
    },
    {
      title: "Possibility",
      description:
        "Our belief in potential drives us to aim for and achieve the impossible.",
      image: "/blue-white-crystal-textured-background_53876-86340.jpg", // Corrected path for the image
    },
  ];
  
const Culture = () => {
  return ( 
   <>
    
    <div className='relative min-h-screen bg-black text-white'>
    <Header/>
<<<<<<< HEAD
    
        <section className='relative md:px-16 '>
        <Image src={'/Rectangle.png'} alt='' width={1400} height={500} className='pl-[10px] pr-[10px] py-16'></Image>
        <div className='relative flex flex-col md:flex-row gap-8 top-[-150px] md:top-[-500px]'>
          <div className='px-8'>
          <h1 className='lg:text-6xl text-[32px] text-white font-bold lg:mt-14 md:mt-[10rem]'>Our Culture</h1>
          <p className=' text-justify text-white lg:text-2xl text-[16px] mt-4'>Our ByteUprise culture is very determined in the bold that they lead. 
            We wear the focus of innovation, cooperation, and constant progress, saying that we are the ones who will not just walk in the shadow and stand out.
             Our vision of the future where we help companies to prosper in a 
            digital world that does not stop changing is now coming to life.</p>
          </div>
          <Image  src={'/Group 24590.jpg'} alt='group' width={550} height={600} className='relative md:right-[50px] rounded-2xl pl-[10px] pr-[10px] lg:mt-16 md:mt-[10rem]'></Image>
        </div>
        </section>
        <section className='relative md:px-16 md:top-[-200px]'>
        <h1 className='lg:text-6xl text-white text-center font-bold text-[32px]'>Pillars of Strength</h1>
        <p className='text-white lg:text-2xl text-[24px] text-center mt-4 pl-[10px] pr-[10px]'>Our pillars are the reason we’re shaping the industry. Our pillars are the reason we’re unstoppable.</p>
        <div className='flex flex-wrap justify-between gap-4 md:gap-0 mt-10 pl-8 md:pl-0 '>
        {pillars.map((pillar, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center  lg:w-[260px] lg:h-[350px] rounded-2xl bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out  border-2 border-solid border-gray-400 h-[400px] w-[95%] mt-4 "
                >
                  <div className="text-8xl w-[80px] h-[80px] mb-4 text-[#8C52FF] flex justify-center icones pt-6 ">
                    {/* Icon */}
                    {pillar.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 pt-14">{pillar.title}</h3>
                  <p className='text-center pt-12 text-[16px]'>{pillar.description}</p>
                </div>
              ))}
=======
    <section className="relative md:px-16 pb-16">
  {/* Background Image */}
  <div className="relative w-full">
    <Image 
      src={'/Rectangle.png'} 
      alt="" 
      width={1700} 
      height={500} 
      className="w-full object-cover md:h-[900px] h-[700px]"
    />
>>>>>>> b2db1446083dba7c7d7913fb284503f87b4de59b

    {/* Content Section */}
    <div className="absolute inset-0 flex flex-col items-center justify-center text-center md:flex-row md:text-left">
      
      {/* Text Section */}
      <div className="px-8 md:w-1/2 order-2 md:order-1 mt-6 md:mt-0">
        <h1 className="lg:text-6xl text-[32px] text-white font-bold">
          Our Culture
        </h1>
        <p className="text-white lg:text-2xl text-[16px] mt-4">
          ByteUprise’s culture centers on determination, collaboration, continuous improvement, and bravery. 
          These behaviors radiate from everybody who works here, and they’re the foundations on which we boldly 
          adventure into the future.
        </p>
      </div>


      <div className="md:w-1/2 flex justify-center order-1 md:order-2 mt-[-20px] md:mt-0">
        <Image  
          src={'/Group 24590.jpg'} 
          alt="group" 
          width={180} 
          height={180} 
          className="rounded-2xl shadow-lg md:w-[500px] md:h-[550px] md:scale-110 md:translate-x-6 md:translate-y-6"
        />
      </div>
    </div>
  </div>
</section>
{/* ⬆ Extra Gap Between Sections */}
<div className="h-[5px] md:h-[200px]"></div> 

<section className='relative md:px-16 mt-12 md:mt-[-80px] pb-16'>
  <h1 className='lg:text-6xl text-white text-center font-bold text-[32px]'>Pillars of Strength</h1>
  <p className='text-white lg:text-2xl text-[18px] text-center mt-4 px-4'>
    Our pillars are the reason we’re shaping the industry. Our pillars are the reason we’re unstoppable.
  </p>
  
  {/* 🔹 Responsive Grid with Spacing */}
  <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 px-4 md:px-0'>
    {pillars.map((pillar, index) => (
      <div
        key={index}
        className="flex flex-col items-center w-full max-w-[340px] h-[400px] rounded-2xl bg-gradient-to-br from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out border-2 border-gray-400 mx-auto"
      >
        <div className="text-7xl w-[80px] h-[80px] mb-3 text-[#8C52FF] flex justify-center items-center pt-6">
          {pillar.icon}
        </div>
        <h3 className="text-lg font-semibold mb-2 pt-6">{pillar.title}</h3>
        <p className='text-center pt-4 text-[14px] px-4'>{pillar.description}</p>
      </div>
    ))}
  </div>
</section>


         <section className="p-8 md:p-16">
                <div className="flex flex-col items-center gap-2">
                  <h1 className="text-white lg:text-[50px]  text-[32px] font-bold mb-4">
                  What we stand for
                  </h1>
                  <p className='text-center  text-[24px] mb-16'>To support our goal, we operate under 3 pillars. Each one is integral to our company culture and how we operate.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {values.map((item, index) => (
                    <div
                      key={index}
                      className=" group relative flex flex-col gap-8  border-2  border-gray-600 rounded-2xl  bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out"
                    >
        
                      <div className="realative z-10 ">
                        <Image src={item.image} alt='work' width={470} height={10} className='h-[200px] rounded-tl-[15px] rounded-tr-[15px] sm:w-[100%] md:h'></Image>
                        <div className='p-6'>
                        <h1 className="text-white-400  lg:text-[32px] text-[24px]font-bold mb-4 ">
                          {item.title}
                        </h1>
                        <p className="text-white-300 mb-8 text-[16px]">{item.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
              <section className='relative  mb-16 px-4 md:px-16 '>
                <h1 className='lg:text-5xl md:text-6xl text-center font-bold mb-16 text-[32px]'>Social Responsibility</h1>
                <div className='relative flex flex-col md:flex-row items-center md:px-32'>
                <div className='bg-[#8C52FF] py-4 md:py-8 pl-4 md:pl-16 pr-4 md:pr-24 rounded-2xl'>
                <p className='text-white lg:text-xl text-[16px]'>
                     ByteUprise is committed to supporting philanthropic efforts
                    to benefit children and families in both the United States
                     and India, including social programs, medical causes, and
                     education. Through direct corporate donations and sponsored
                     employee team involvement in fundraising events, ByteUprise
                     believes in elevating our shared responsibility to give back
                     and benefit our communities:
                  </p>
                <ul className="list-disc pl-8 lg:text-xl text-16px]">
                     <li>
                       Donated medical equipment, PPE for healthcare personnel,
                       and food for patients to multiple medical facilities in
                      Jaipur to help address the India COVID-19 crisis.
                     </li>
                     <li>
                       professionals in Jaipur hospitals as a token of
                       representative gratitude for the dedication and compassion
                       of all healthcare workers across India working tirelessly
                       to treat COVID patients.
                     </li>
                     <li>
                      1,000,000 meal donation to Greater Chicago Food
                       Depository.
                    </li>
                     <li>
                       Team participation in Safe Haven Run - IL to help combat
                      homelessness.
                     </li>
                     <li>
                      Monthly donation to Akshaya Patra Foundation to support
                       food relief.
                     </li>
                     <li>
                       Annual educational scholarship program sponsoring 50
                       students.
                     </li>
                    <li>
                       Monthly financial assistance for 100 thalassemia patients.
                    </li>
                  </ul>
                  </div>
                  <Image src={"/Component 86.png"} alt='' width={400} height={400} className='relative md:left-[-80px]'></Image>
                  </div>
              </section>
              <Footer/>
    </div>
   </>
  )
}

export default Culture








