import React from "react";
import Header from "./Header";
import Card from "./Card";
import Programs from "./Programs"
import JobListing from "./JobListing";


export default function page() {
  return (
    <div>
      <Header />
      <Card />
      <Programs/>
      <JobListing/>
    </div>
  );
}
