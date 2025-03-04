import React from 'react';
import Image from 'next/image';

interface CardDataType {
  img: string;
  title: string;
  text: string;
}

interface CardProps {
  cardData: CardDataType;
}

const Card: React.FC<CardProps> = ({ cardData }) => {
  return (
    <div className="flex justify-center items-center  flex-col rounded-3xl h-96 md:w-[18.1rem] my-4 md:mx-6  py-[0.05rem] bg-gradient-to-r from-[#4C4C4C] to-[#8C52FF] relative">
      <div
        className="flex justify-center items-center flex-col px-5 rounded-3xl h-96 md:w-72 bg-custom-gradient"
      >
        <div className="flex flex-col space-y-3 justify-center items-center px-5">
          <div className='bg-[#8C52FF] rounded-full h-16 w-16 flex justify-center items-center'>
            <Image className='h-8' src={cardData.img} alt="icons" width={64} height={64} />
          </div>
          <h1 className="text-xl text-nowrap">{cardData.title}</h1>
          <p className="text-center text-xs">{cardData.text}</p>
        </div>

        <button className="relative group  border-2 hover:border-none rounded-full pl-6 pr-6 hover:pr-12 py-3 mt-10 text-[#4C4C4C] hover:text-white hover:bg-[#8C52FF] transition-all duration-700">
          Read More
          <span className="absolute left-[7rem] top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100  transition-all duration-700 text-white">
            ➔
          </span>
        </button>
      </div>
    </div>
  );
};

export default Card;
