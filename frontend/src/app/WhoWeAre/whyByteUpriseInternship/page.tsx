import React from "react";
import Internship from "./Internship";
import Header from '@/components/Header/Header';
import Footer from '@/components/footer'
import Difference from "./Difference";
import Card from "./Card";

const page = () => {
  return (
    <div className="overflow-x-hidden bg-white text-gray-900">
      <Header />
      <Internship />
      <Difference />
      <Card />
      <Footer />
    </div>
  );
};

export default page;
