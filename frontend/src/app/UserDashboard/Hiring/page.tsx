import React from "react";
import Head from "./Head";
import Card from "./Card";
import JobCard from "./JobCard";
import Applications from "./Applications";

export default function page() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Head />
      <Card />
      <JobCard />
      <Applications />
    </div>
  );
}
