import Image from 'next/image';
import Footer from "@/components/footer";
import Header from "@/components/Header/Header";
import ReadMoreButton from "@/components/Buttons/ReadMorebutton";
import Link from 'next/link';


const caseStudies = [
  {
    title: "BLENZ COFFEE",
    descTitle: "Blenz",
    image: "/images/coffee.jpg",
    stat: "+22%",
    statDesc: "CONVERSION SESSIONS",
    description: "Blenz needed a fresh new website to reflect their updated branding, and to help customers more easily find their way to online orders, app downloads, and perks.",
  },
  {
    title: "AXIS",
    descTitle: "Axis Insurance",
    image: "/images/axis.jpg",
    stat: "+347%",
    statDesc: "ORGANIC SEARCH TRAFFIC",
    description: "Axis Insurance needed an all-new website to support a huge rebrand. The goal was to launch a visually powerful site that would significantly improve usability, navigation, and showcasing their specialized expertise.",
  },
  {
    title: "AILM ESTATE",
    descTitle: "Alim Estate",
    image: "/images/stairs.jpg",
    stat: "",
    statDesc: "",
    description: "Ailm Estate needed a striking new website to launch both their business and their products, while building on the rich generational story of their founders.",
  },
  {
    title: "TREE ISLAND",
    descTitle: "Tree Island Yogurt",
    image: "/images/nature.jpg",
    stat: "+378%",
    statDesc: "ORGANIC SEARCH TRAFFIC",
    description: "Tree Island Yogurt needed a way more polished business website, with engaging product pages and brand storytelling to draw potential customers into their values.",
  },
  {
    title: "COWICHAN",
    descTitle: "Tourism Cowichan",
    image: "/images/autumn.jpg",
    stat: "+339%",
    statDesc: "CONVERSION RATE",
    description: "Tourism Cowichan needed a new website to get visitors excited about all this earthy, welcoming regions has to offer. This project required a strong architecture with emphasis on featured and related content, for easy browsing and content discovery.",
  },
  {
    title: "HILL & PONTON",
    descTitle: "Hill & Ponton",
    image: "/images/explore.jpg",
    stat: "",
    statDesc: "",
    description: "Hill & Ponton’s massive resource site used a lot of custom code that required a developer to make even small changes. They needed a full redesign to improve content management, and also the discoverability and navigability of all those resources to drive conversions.",
  },
];

export default function CaseStudies() {
  return (
    
    <div className="bg-black text-white">
        <Header/>
      {/* Header Section */}
      <div className="relative md:h-[600px] flex flex-col md:flex-row items-center px-[20px] md:px-[105px] py-4 md:py-20 sm:pt-60">
        <Image
          src="/images/notebook.png"
          alt="Header Image"
          layout="fill"
          objectFit="cover"
          className='p-10 fit mt-24'
        />
        <div className="relative z-10 md:mb-80 max-w-2xl mt-16 md:mt-36">
          <h1 className="lg:text-[70px] md:text-[60px] text-[40px] text-center md:text-left  font-bold mt-8">Case Studies</h1>
          <h1 className="md:text-2xl text-[24px] font-bold text-[#8C52FF] text-center md:text-left  mt-4">Our Work in Action</h1>

          <p className="md:text-2xl text-[20px] text-center font-inter md:text-left  text-gray-300 mt-4">
            Explore our web design case studies to see how we craft experiences that look great, perform well, 
            and drive serious results.
          </p>
        </div>
      </div>

      {/* Grid Section */}
      <div className="mt-36 max-w-7xl mx-auto px-[20px] md:px-[105px]  py-12 grid grid-cols-1 md:grid-cols-2 gap-20 mb-8">
        {caseStudies.map((study, index) => (
          <div key={index} className="relative group w-[95%] mx-auto">
            <div className="relative w-full h-[400px] md:h-[650px] overflow-hidden">
              <Image
                src={study.image}
                alt={study.title}
                layout="fill"
                objectFit="cover"

                className="group-hover:scale-105 transition-transform duration-300 opacity-60"
              />
              {/* Text Overlay in Center */}
              <div className="absolute inset-0 flex justify-center items-center">
                <h2 className="text-3xl font-inter text-white px-6 py-3 rounded-lg">
                  {study.title}
                </h2>
              </div>
              {/* Bottom Left Text with Black Background */}
              {study.stat && (
                <div className="absolute bottom-6 left-6 bg-black px-5 py-3 text-white font-semibold">
  <div className="text-5xl">{study.stat}</div>
  <div className="text-xl">{study.statDesc}</div>
</div>

              )}
            </div>
            {/* Details Section */}
            <div className="mt-6">
            <div className="text-[24px] text-center md:text-left  md:text-4xl mb-6 font-bold">{study.descTitle}</div>
            <p className="text-[20px] text-center md:text-left md:text-2xl text-gray-300">{study.description}</p>
            <Link href='/OurInsights/SuccessStories/BlenzCoffee'>
              <ReadMoreButton/>
              </Link>
            </div>
          </div>
        ))}
      </div>
      <Footer/>
    </div>
  );
}
