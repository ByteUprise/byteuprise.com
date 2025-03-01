import React from 'react'
import Image from 'next/image'
import { useState } from 'react';
const frequentfaqs = [
    {
      question: "What is ByteUprise?",
      ans: "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
    },
    {
      question: "What is the duration of Internship?",
      ans: "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
    },
    {
      question: "What is the criteria for selection?",
      ans: "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
    },
    {
      question: "When does the internships starts?",
      ans: "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
    },
    {
      question: "Is the internship Offline or Online?",
      ans: "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
    },
    {
      question: "Is there any fees for the internship?",
      ans: "This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.",
    },
  ];



const Faq = () => {
  const [rotations, setRotations] = useState([false, false, false,false,false,false]);

  // Function to handle rotation toggle for an item
  const handleClick = (index:number) => {
    const newRotations = [...rotations];
    newRotations[index] = !newRotations[index]; // Toggle the rotation for the clicked item
    setRotations(newRotations);
  };
  return (
    <section className="px-[20px] md:px-[105px] py-20">
    <p className="text-white  text-center text-[24px] md:text-4xl">
      Any Questions? Answered.
    </p>
    <h1 className="text-white text-center text-[32px] md:text-4xl  font-bold mb-16">
      Frequently asked questions
    </h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
      <div>
        <Image
          src={"/images/faq.png"}
          alt="faq"
          width={550}
          height={520}
        ></Image>
      </div>
      <div>
        {frequentfaqs.map((item, index) => (
          <div key={index} className="mb-6">
            <details className="group border-2 border-[#8C52FF] rounded-xl bg-black px-4">
              <summary className="flex justify-between items-center w-full p-4  cursor-pointer list-none bg-black" onClick={()=>handleClick(index)}>
                <span className={`font-[FK Grotesk Neue Trial] font-semibold text-[16px] md:text-xl ml-6 ${rotations[index]?'text-[#8C52FF]': 'text-white'}`}>
                  {item.question}
                </span>
                <svg
                  width="24"
                  height="14"
                  viewBox="0 0 24 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`${rotations[index]? 'rotate-180' : 'rotate-0'}`}
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M23.5227 2.96689L13.1523 13.3373C12.5159 13.9737 11.4841 13.9737 10.8477 13.3373L0.477287 2.96689C-0.159096 2.33051 -0.159096 1.29873 0.477287 0.662344C1.11367 0.025962 2.14545 0.025962 2.78183 0.662344L12 9.88052L21.2182 0.662345C21.8546 0.0259629 22.8863 0.0259629 23.5227 0.662345C24.1591 1.29873 24.1591 2.33051 23.5227 2.96689Z"
                    fill="white"
                  />
                </svg>
              </summary>
              <div className="bg-black border-t-2 border-[#8C52FF] p-4">
                <p className="text-white text-[16px] md:text-xl mb-6">{item.ans}</p>
                <button className="bg-[#8C52FF] text-white text-[16px] md:text-xl font-bold p-2 md:p-4 rounded-full">
                  Learn More
                </button>
              </div>
            </details>
          </div>
        ))}
      </div>
    </div>
  </section>
  )
}

export default Faq