"use client";
import React from "react";
import Cards from "@/components/WebDevelopmentPackages/Cards";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import Image from "next/image";

function page() {
  return (
    <div className="bg-black text-white">
      <Header />
      {/* Hero section start */}
      <div>
        <div className="mt-12 flex flex-col sm:flex-row justify-center sm:justify-between space-x-0  items-center max-w-7xl mx-auto mb-20 md:mb-44 flex-wrap relative ">
          {/* left */}
          <div className="space-y-4 order-2 md:order-1 mt-28 md:mt-0 flex flex-col">
            <h1 className="font-bold text-5xl md:text-6xl ">
              Website Development <br /> Packages
            </h1>
            <p className="text-center text-xl md:text-start pt-4">
              Are you looking for affordable website development packages in
              India?
            </p>
            <p className="text-center text-xl md:text-start pt-4">
              RankON Technologies offers affordable website development <br />
              packages for small businesses at very affordable prices.
            </p>
          </div>

          {/* right images */}
          <div className="relative order-1 md:order-2 w-96 h-96 md:right-10 top-16">
            <Image
              className="h-[26rem] w-[18rem] absolute left-14 bottom-8"
              src="/images/Vector.png"
              width={384}
              height={224}
              alt=""
            />

            <Image
              className="h-48 w-64 md:h-56 md:w-96  rounded-md border md:mr-16 absolute md:right-14 bottom-56 inset-0 object-cover"
              src="/images/Rectangle543.png"
              width={384}
              height={224}
              alt="hhih"
            />
            <Image
              className=" h-48 md:h-56 w-64 md:w-94  rounded-md mt-20 ml-8 md:ml-16 border absolute right-14 bottom-40 inset-0 object-cover"
              src="/images/Rectangle544.png"
              width={384}
              height={224}
              alt="hihi"
            />
          </div>
        </div>
      </div>
      {/* Hero section ends */}

      {/* Company section starts */}

      <div className="max-w-5xl mx-auto flex flex-col justify-center items-center mb-14">
        <h1 className="mb-11">Our students placed in company</h1>

        {/* slider */}

        <div className="max-w-[100vw] md:max-w-10xl overflow-hidden">
          <div className="flex space-x-16 items-center mb-16 animate-loop-scroll max-w-7xl">
            <div className="flex space-x-16">
              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/google.png" alt="" width={28} height={28} />
                <span>Google</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/logoipsum1.png" alt="" width={28} height={28}  />
                <span>Logoipsum</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/logoipsum2.png" alt="" width={28} height={28} />
                <span>Logoipsum</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/TwitterX.png" alt="" width={28} height={28} />
                <span>Twitter</span>
              </div>
            </div>

            {/* copy1 icon */}

            <div className="flex space-x-16 ">
              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/google.png" alt="" width={28} height={28} />
                <span>Google</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/logoipsum1.png" alt="" width={28} height={28} />
                <span>Logoipsum</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/logoipsum2.png" alt="" width={28} height={28} />
                <span>Logoipsum</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/TwitterX.png" alt="" width={28} height={28} />
                <span>Twitter</span>
              </div>
            </div>

            {/* copy2 icon */}

            <div className="flex space-x-16 ">
              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/google.png" alt="" width={28} height={28} />
                <span>Google</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/logoipsum1.png" alt="" width={28} height={28} />
                <span>Logoipsum</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/logoipsum2.png" alt="" width={28} height={28} />
                <span>Logoipsum</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/TwitterX.png" alt="" width={28} height={28} />
                <span>Twitter</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/logoipsum1.png" alt="" width={28} height={28} />
                <span>Logoipsum</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/logoipsum2.png" alt="" width={28} height={28} />
                <span>Logoipsum</span>
              </div>
            </div>

            {/* copy3 icon */}

            <div className="flex space-x-16 ">
              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/google.png" alt="" width={28} height={28} />
                <span>Google</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/logoipsum1.png" alt="" width={28} height={28} />
                <span>Logoipsum</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/logoipsum2.png" alt="" width={28} height={28} />
                <span>Logoipsum</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/logoipsum1.png" alt="" width={28} height={28} />
                <span>Logoipsum</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/logoipsum2.png" alt="" width={28} height={28} />
                <span>Logoipsum</span>
              </div>

              <div className="flex space-x-1 items-center">
                <Image className="h-7" src="/images/TwitterX.png" alt="" width={28} height={28} />
                <span>Twitter</span>
              </div>
            </div>
          </div>
        </div>
        {/* end slider */}

        <div
          className="flex mt-12 flex-col md:flex-row items-center justify-center md:justify-between space-x-0
     md:space-x-48"
        >
          {/* left */}
          <div>
            <h1 className="font-bold text-5xl text-nowrap mb-5 ">
              About Website
              <br />
              Development <br /> Packages
            </h1>
          </div>

          {/* right */}
          <div>
            <p className="text-center">
              Give your business a kick start with developing a website. RankON
              Technologies offers affordable website development packages for
              small businesses, and provide great features to make your website
              unique and attractive to your industry <br />
              competitors. <br /> We understand the benefits of a website for
              any business thus we offer affordable website development pricing
              packages to serve every single business no matter small, big or
              startup.
            </p>
          </div>
        </div>
      </div>

      {/* Company section ends */}

      <Cards />
      <div className="max-w-6xl m-auto flex flex-col justify-center items-center space-y-6 mt-10 md:mt-20 mb-24">
        <h1 className="font-bold text-3xl text-center">
          Why Should You Invest In Website Development Packages
        </h1>
        <p className="text-center text-xl  mx-7">
          Website development packages are affordable and affordable for Indian
          web development companies. It’s always a good decision to outsource
          website development to India to reduce the cost of website
          development. We at RankON Technologies understand the guidelines
          and features that make a website great so we don’t waste time on
          experiments and we always work to save the cost of website development
          for our clients so they don’t have to invest more in website
          development packages. We also offer affordable website maintenance
          packages to our clients so they can easily run their website with a
          small investment.
        </p>
      </div>

      <Footer />
    </div>
  );
}

export default page;
