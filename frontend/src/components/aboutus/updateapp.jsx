import React from "react";
import HeroSection from "./components/HeroSection/HeroSection";
import CompaniesMarquee from "./components/CompaniesMarquee/CompaniesMarquee";
import AboutUs from "./components/AboutUs/AboutUs";
import Header from "./components/header/Header";

function App() {
  return (
    <div>
      <Header />
      <HeroSection />
      <CompaniesMarquee />
      <AboutUs />
    </div>
  );
}

export default App;
