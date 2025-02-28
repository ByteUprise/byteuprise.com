import React from 'react';
import Card from './Card';
import CardData from '@/app/card.json';

interface CardDataType {
  id: number; 
  img : string;
  title: string; 
  text: string; 
}

const Cards: React.FC = () => {
  return (
    <div className="  px-[20px] md:px-[105px]">
      <h1 className="font-bold text-[32px] text-center md:text-4xl mb-3 mt-10 ">Packages</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mx-auto mt-16">
        {CardData.map((data: CardDataType, index: number) => (
          <Card key={index} cardData={data} />
        ))}
      </div>
    </div>
  );
};

export default Cards;
