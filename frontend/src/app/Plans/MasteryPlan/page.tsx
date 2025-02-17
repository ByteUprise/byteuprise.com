import React from "react";
import Plan from "./Plan";
import ProgramFeature from "../EssentialPlan/ProgramFeature";
import ProgramTimeline from "../EssentialPlan/ProgramTimeline";
import Skills from "../EssentialPlan/Skills";
import Journey from "./Journey";

import Footer from "@/components/footer";
import Header from "@/components/Header/Header";

const YourComponentName: React.FC = () => {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Header />
      <Plan />
      <ProgramFeature />
      <ProgramTimeline />
      <Skills />
      <Journey />
      <Footer />
    </div>
  );
};

export default YourComponentName;
