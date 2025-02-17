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
      title: "Interview",
      description:
        "Selected candidates will be invited for virtual interview",
    },
    {
        number:'4',
        title: "Final Selection",
        description:
          "Successfull candidates will receive offer letter",
      }
  ];
const JoinProcess = () => {
  return (
    <section className="px-[20px] md:px-[105px] my-20">
        <div className="flex flex-col items-center gap-2">
        <p className='text-center text-[#8C52FF] text-[16px]  md:text-2xl mb-4'>Application Process</p>
          <h1 className="text-white text-[32px] md:text-4xl  font-bold mb-16">
            How to Join Us
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {joinProcess.map((item, index) => (
            <div
              key={index}
              className=" group relative flex flex-col gap-8 p-4 md:p-8 border-[1.75px] rounded-2xl border-gray-700  bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out"
            >
          
              <div className="realative z-10 flex flex-col items-center ">
                <h1 className="text-white-400 text-center text-3xl font-bold px-4 py-2 bg-[#8C52FF] rounded-full">{item.number}</h1>
                <h1 className="text-white-400  text-xl  mt-4">
                  {item.title}
                </h1>
                <p className="text-white-300 text-center mt-4">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
  )
}

export default JoinProcess