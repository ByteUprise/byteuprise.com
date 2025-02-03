"use client";
import React from "react";
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";
export default function Blenz() {
 


  return (
    <main className="bg-black text-white min-h-screen "><br></br>
      {/* Hero Section */}
      <Header />
     <section className="bg-[#8357DA] h-[650px]">
      <div className=" max-w-7xl h-[700px] mx-auto ml-[220px] ">
      <p className="text-white text-4xs pt-[110px] font-bold">BUILD WITH REFOUNDRY</p>
      <h1 className="text-white text-8xl font-bold pt-[20px] ">Blenz</h1>
      <div className="flex flex-row">

        <div className="">
      <p className="pt-[100px] inter-100 text-3xl text-white ">Services:</p>
      <p className="pt-[20px] text-[15px] text-gray-100 ">Custom WordPress
<br></br>User Experience Design<br></br>Web Design<br></br>Web Hosting & Maintenance</p>
</div>

<div className="relative z-10 w-[400px] h-[500px] bg-[url('/coffee.jpeg')] bg-cover bg-center ml-[500px]"></div>

<svg width="388" height="388" viewBox="0 0 388 388" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute z-0 mt-[200px] ml-[780px]">
<g filter="url(#filter0_f_4694_9045)">
<circle cx="194" cy="194" r="190" fill="black"/>
<circle cx="194" cy="194" r="189.5" stroke="#8C52FF"/>
</g>
<defs>
<filter id="filter0_f_4694_9045" x="0" y="0" width="388" height="388" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
<feFlood floodOpacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feGaussianBlur stdDeviation="2" result="effect1_foregroundBlur_4694_9045"/>
</filter>
</defs>
</svg>
</div>


    
      {/* <Morquee1 /> */}
      </div>
     
     </section>

     <section className="bg-black text-white flex flex-col items-center p-8 mt-[250px]">
     <h1 className="text-4xl font-bold mb-6">About the Company</h1>
        <div className=" w-full flex flex-row mt-[60px]">
      <div className="max-w-4xl ml-[220px]">
        <h2 className="text-2xl font-bold">Blenz Coffee</h2>
        <p className="mt-2 text-[18px]">
          Blenz distinguishes itself from other Canadian coffee <br></br>chains with handcrafted, innovative beverages
          that <br></br> boast authentic ingredients, plus genuine interactions <br></br>with customers and comfortable coffee house<br></br>
          environments. They’ve been a market leader since <br></br> 1992.
        </p>
        
        <h2 className="text-2xl font-bold mt-6">Objectives</h2>
        <ul className="list-disc list-inside mt-2 text-[18px]">
          <li>Improve the overall aesthetic and user experience <br></br>and make the site more engaging.</li><br></br>
          <li>Drive conversion of site visitors into contacts and,<br></br> ultimately, customers through the app.</li><br></br>
          <li>Implement a more user-friendly and easy-to<br></br>manage menu area, including new drinks and <br></br>seasonal campaigns.</li>
        </ul>
        </div>

        <div className="ml-[240px] ">
        
        <h2 className="text-2xl font-bold ">Results</h2>
        <div className="mt-4 ">
          <div className="bg-white text-black p-4 w-[400px]">
            <h3 className="text-xl font-bold">Engaged sessions</h3>
            <p className="text-4xl font-bold mt-[10px]">+22% <span className="text-sm  ">Year-Over-Year</span></p>
           
          </div>
          
          <div className="bg-white text-black p-4  mt-[50px] w-[400px]">
            <h3 className="text-xl font-bold">Pageviews</h3>
            <p className="text-4xl font-bold mt-[10px]">+103% <span className="text-sm  ">Year-Over-Year</span></p>
           
          </div>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-black text-white flex flex-col p-8 mt-[100px]">
      <h1 className="text-4xl font-bold mb-6 ml-[720px]">Phases</h1>
      
      <div className="max-w-6xl ml-[220px] mt-[60px] ">
        {/* Phase 1 */}
        <div className="flex flex-col md:flex-row items-start gap-6">
          <div className="">
            <h2 className="text-2xl font-bold">Phase 1</h2>
            <h3 className="text-2xl font-bold mt-[40px]">Prototyping</h3>
            <p className="mt-2 text-[18px]">
              Blenz has been a greater Vancouver coffee house <br></br>staple for over 30 years, with locations expanding<br></br> into southwestern BC. Their old website needed a<br></br> redesign to improve mobile navigation and their<br></br>
              flows for perks and online orders. They also went<br></br> through a rebrand that needed to be captured.
            </p><br></br>
            <p className="mt-2 text-[18px]">
              The key focus for the sitemap and UX designs was<br></br> on usability and paths through the site. We wanted<br></br>
              to make sure users could quickly explore the menu<br></br> and place orders, but also do other vital tasks like<br></br>
              find a location, check nutrition information, and get <br></br>the Blenz app. The driving force was communicating<br></br>
              their premium offering and rewards.
            </p>
          </div>
          <div className=" ml-[150px] mt-[60px]">
            <img
              src="/Blenzphase1.png"
              alt="Prototyping"
              className=" h-[400px] w-[500px]"
            />
          </div>
        </div>
         {/* Phase 2 - Style */}
        <h2 className="text-2xl font-bold mt-[150px]">Phase 2</h2>
       
        <div className="flex flex-col md:flex-row gap-6 mt-[40px] ">
        <div className="">
            <img
              src="/Blenzphase2.png"
              alt="Style"
              className=" h-[400px] w-[500px]"
            />
          </div>
          <div className="ml-[70px]">
            <h3 className="text-2xl font-bold mt-2 ">Style</h3>
            <p className="mt-2 text-[18px]">
              Blenz has a great palette of colors that make you<br></br> think of a warm coffee shop and tasty beverages.<br></br>
              Their old site leaned more heavily on the yellows <br></br>and browns. We were able to add depth and texture<br></br>
              to the pages by playing with more tints and shades,<br></br> and playing up the fun blues and greens in the<br></br>
              background illustrations that came with their rebrand.
            </p>
          </div>
          
        
        </div>

        {/* Phase 2 - Bringing it all together */}
        <div className="mt-6">
        <h2 className="text-2xl font-bold mt-[150px]">Phase 2</h2>
          <h3 className="text-2xl font-bold mt-[10px]">Bringing it all together</h3>
          <p className="mt-2 text-[18px] mt-[10px]">
            The new Blenz website makes their rebranded content shine. It’s spacious, extremely easy to browse, and has
            numerous enticing paths to get the app and place orders. There’s fresh storytelling around their ingredients,
            which are their big differentiator. A mega-menu viewable on desktop devices allows promotional content. And
            we added a new store locator for them, to help people who are already on the site instead of having to exit to
            do a maps search. To top it all off, we redesigned and rebuilt their franchisee portal at the same time, all
            on our site builder plugin, refoundry.
          </p>
        </div>
      </div>
    </section>
     


     {/* Footer */}
      <Footer />
     </main>
 );
}


