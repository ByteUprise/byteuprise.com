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
    <div className="max-w-5xl flex flex-col justify-center items-center mx-auto">
      <h1 className="font-bold text-4xl mb-3 mt-10">Packages</h1>
      <div className="flex items-center flex-wrap justify-center">
        {CardData.map((data: CardDataType, index: number) => (
          <Card key={index} cardData={data} />
        ))}
      </div>
    </div>
  );
};

export default Cards;
