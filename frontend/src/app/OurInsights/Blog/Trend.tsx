import React from "react";
import Image from "next/image";
export default function Trend () {
  const data = [
    {
      Image: "/images/b-13.png",
      Field: "web Development",
      Time: "5 min read",
      Title: "The Rise of Web Assembly",
      Description:
        "Exploring how WebAssembly is revolutionizing web performance and enabling new possibilities in browser-based applications",
      userImage: "/images/b-19.png",
      userName: "Sarah Johnson",
      postDate: "Posted on April 12, 2025",
    },

    {
      Image: "/images/b-14.png",
      Field: "Machine Learning",
      Time: "7 min read",
      Title: "The Future of Neural Network",
      Description:
        "Deep dive into how neural networks are evolving and their impact on artificial intelligence applications",
      userImage: "/images/b-20.png",
      userName: "Michael chen",
      postDate: "Posted on April 10, 2025",
    },

    {
      Image: "/images/b-15.png",
      Field: "CyberSecurity",
      Time: "6 min read",
      Title: "Zero Trust Security Model",
      Description:
        "Understanding the implementation and benefits of zero trust architecture in modern security frameworks",
      userImage: "/images/b-21.png",
      userName: "Emily Rodriguez",
      postDate: "Posted on April 8, 2025",
    },

    {
      Image: "/images/b-16.png",
      Field: "Digital Marketing",
      Time: "5 min read",
      Title: "Digital Marketing Trend 2024",
      Description:
        "New strategies and technologies reshaping the digital marketing landscape",
      userImage: "/images/b-22.png",
      userName: "Alex Turner",
      postDate: "Posted on April 7, 2025",
    },

    {
      Image: "/images/b-17.png",
      Field: "IoT",
      Time: "6 min read",
      Title: "IoT Revolution",
      Description:
        "How the Internet of Things is transforming industries and daily life",
      userImage: "/images/b-23.png",
      userName: "David Park",
      postDate: "Posted on April 5, 2025",
    },

    {
      Image: "/images/b-18.png",
      Field: "Cloud Computing",
      Time: "7 min read",
      Title: "Future of cloud computing",
      Description:
        "Latest developments in cloud technologies and their impact on business",
      userImage: "/images/b-24.png",
      userName: "Rachel Wong",
      postDate: "Posted on April 3, 2025",
    },
  ];

  const fieldColors = [
    "bg-red-500",
    "bg-yellow-500",
    "bg-blue-500",
    "bg-green-500",
    "bg-orange-500",
    "bg-purple-500",
  ];

  return (
    <div className="bg-black text-white pb-20 pt-24">
      <div className="flex sm:pl-10 sm:pr-10 sm:justify-between  justify-center flex-wrap">
        <div>
<<<<<<< HEAD
          <h1 className="text-[32px] md:text-[60px] font-bold mt-4 sm:mt-0 lg:pl-16 lg:pr-16">Latest Trends</h1>
=======
          <h1 className="text-[40px] font-bold mt-4 sm:mt-0 lg:pl-16 lg:pr-16">Latest Trends</h1>
>>>>>>> 207dac55a869ba9b1512b60a1a956534aed04c47
        </div>
        <div className="flex gap-5 flex-wrap justify-center mt-4 lg:pr-16">
          <div className="h-10 w-[160px] bg-white text-black text-center md:text-[18px] text-[14px] p-3">
            <p>All Categories</p>
          </div>
          <div className="h-10 w-[160px] bg-white text-black text-center md:text-[18px] text-[14px] p-3">
            <p>Latest First</p>
          </div>
        </div>
      </div>

      {/* CARD PART */}
      <div className="    mt-10  flex flex-wrap justify-center gap-5 pl-2 pr-2 ">
        {data.map((item, idx) => (
          <div
            key={idx}
            className="h-[400px] lg:h-[400px] lg:w-[360px] bg-custom-gradient-2 hover:bg-custom-gradient md:mt-20 mt-10 sm:w-[100%] w-[100%] "
          >
            <div>
              <Image src={item.Image} alt={item.Title} height={20} width={360} className="lg:h-[200px] lg:w-[360px] h-[200px] sm:w-[100%] md:w-[100%] w-[100%]"/>
            </div>
            <div className="flex gap-2 pt-2 items-center">
              <p
                className={`${
                  fieldColors[idx % fieldColors.length]
                } ml-4 pt-[2px] px-4 text-[10px] rounded-[5px] font-bold`}
              >
                {item.Field}
              </p>
              <p className="text-[12px] pt-1">{item.Time}</p>
            </div>
            <div>
              <p className="pl-4 pt-2">{item.Title}</p>
              <p className="pt-2 pl-4 text-[14px]">{item.Description}</p>
            </div>

            <div className="flex">
              <div className={`${idx === 1 || idx === 2 ? 'mt-8' : 'mt-3'} ml-4`}>
                <Image src={item.userImage}className={` h-[30px] w-[30px]`} height={30} width={30} alt="image" />
              </div>
              <div className={`${idx === 1 || idx === 2 ? 'pt-8' : 'pt-3'}`}>
                <p className="pl-2 text-[12px]">{item.userName}</p>
                <p className="pl-2 text-[11px]">{item.postDate}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
