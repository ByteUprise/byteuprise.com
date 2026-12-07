import React from 'react'

const joinProcess = [
    {
      number:'1',
      title: "Submit Application",
      description:
        "Fill out online application form with your detatils and portfolio",
    },
    {
      number:'2',
      title: "Intial Review",
      description:
        "Our team will review your application and portfolio",
    },
    {
      number:'3',
      title: "Program Selection",
      description:
        "Select the program that aligns perfectly with your career goals.",
    },
    {
        number:'4',
        title: "Start Program",
        description:
          "Kickstart your internship journey and gain real-world experience.",
      }
  ];
const ApplyProcess = () => {
  return (
    <section className="px-[20px] md:px-[105px] mt-20">
          <h1 className="text-white text-[32px] text-center  font-bold mb-16">
           Application Process
          </h1>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {joinProcess.map((item, index) => (
            <div
              key={index}
              className=" group relative flex flex-col gap-8 p-4 md:p-8 border-[1.42px] border-[#313131] rounded-2xl   bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out"
            >
          
              <div className="realative z-10 flex flex-col items-center ">
                <h1 className="text-white-400 text-center text-3xl font-bold px-4 py-2 bg-[#8C52FF] rounded-full">{item.number}</h1>
                <h1 className="text-white-400 font-semibold  text-[18px]  mt-4">
                  {item.title}
                </h1>
                <p className=" text-[16px] text-center mt-4">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
  )
}

export default ApplyProcess