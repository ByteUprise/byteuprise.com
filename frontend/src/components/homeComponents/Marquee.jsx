import React from "react";
import logo1 from '../../assets/images/LOGO1.png';
import logo2 from '../../assets/images/LOGO3.png';
import logo3 from '../../assets/images/LOGO2.png';
import webDevImg from '../../assets/images/web.jpg'; // Add your web development image path

const Home = () => {
  return (
    <div>
      {/* Marquee Section */}
      <div className="text-center bg-black py-5">
        <h2 className="text-lg font-bold mb-4 text-white">Our students placed in company</h2>
        <div className="overflow-hidden relative flex justify-center items-center max-w-4xl mx-auto">
          <div className="flex animate-marquee gap-8 items-center">
            <div className="flex items-center">
              <img src={logo1} alt="Google" className="w-8 h-8" />
              <span className="text-white text-sm ml-2">Google</span>
            </div>
            <div className="flex items-center">
              <img src={logo2} alt="Logoipsum" className="w-8 h-8" />
              <span className="text-white text-sm ml-2">Logoipsum</span>
            </div>
            <div className="flex items-center">
              <img src={logo3} alt="Twitter" className="w-8 h-8" />
              <span className="text-white text-sm ml-2">Twitter</span>
            </div>
            <div className="flex items-center">
              <img src={logo2} alt="Logoipsum" className="w-8 h-8" />
              <span className="text-white text-sm ml-2">Logoipsum</span>
            </div>
            <div className="flex items-center">
              <img src={logo1} alt="Google" className="w-8 h-8" />
              <span className="text-white text-sm ml-2">Google</span>
            </div>
            <div className="flex items-center">
              <img src={logo3} alt="Twitter" className="w-8 h-8" />
              <span className="text-white text-sm ml-2">Twitter</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
