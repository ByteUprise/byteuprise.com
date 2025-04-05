import React from "react";
import Plan from "./Plan";
import Journey from "./Journey";

import Footer from "@/components/footer";
import Header from "@/components/Header/Header";
import ProgramFeature from "../EssentialPlan/ProgramFeature";
import GrowthmTimeline from "../GrowthPlan/GrowthProgramTimeline";
import Skills from "../GrowthPlan/Skills";

const YourComponentName: React.FC = () => {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Header />
      <Plan />
      <ProgramFeature/>
      <GrowthmTimeline/>
      <Skills/>
      <Journey />
      <Footer />
    </div>
  );
};

export default YourComponentName;
