"use client";
import { useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { Monitor, Paintbrush, Shield, Smartphone, Layout } from "lucide-react";
import { LineChart, Volume2, Settings } from "lucide-react";
import MarqueeSection from "@/components/marquee-section";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import { FileText } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const roles = [
  {
    title: "Business Owner",
    icon: LineChart,
    description:
      "Perfect for entrepreneurs and business leaders looking to grow their online presence and manage their digital operations effectively.",
      heading: "Business Owner",
    popupContent:
      "We love Entrepreneurs and small bussiness owners.We understand that the primary purpose of a website is not to look good but to attract new leads and customer",
  },
  {
    title: "In Charge of Marketing",
    icon: Volume2,
    description:
      "Ideal for marketing professionals who need powerful tools to create and manage successful digital marketing campaigns.",
      heading: "In Charge of Marketing",
    popupContent:
      "We love marketing seriously.Our sites are not designed to be just another pretty face but to deliver new leads and customers to our clients.Check out our design approach to learn more ",
  },
  {
    title: "Website Administrator",
    icon: Settings,
    description:
      "Built for technical professionals who manage website infrastructure, security, and performance optimization.",
      heading: "Website Administrator",
    popupContent:
      "Does your current site drive you crazy? We can help. We Specialize in dessigning and developing custom website which are super easy to update and edit your own without having to konw code.",
  },
];

interface TimelineCard {
  title: string;
  description: string;
}

const cards: TimelineCard[] = [
  {
    title: "No Idea",
    description:
      "That's okay. We can help clarify the scope of the project, along with your goals to give you a realistic timeline for the project.",
  },
  {
    title: "1-3 Months",
    description:
      "Great! That's a pretty reasonable timeframe. We're happy to work with that timeline.",
  },
  {
    title: "Yesterday!",
    description:
      "Whoa! Hold it there partner. Our minimum time for turning around projects is 6 weeks, with most projects taking 6-12 weeks.",
  },
];
const features = [
  {
    icon: <Layout className="w-6 h-6 text-purple-600" />,
    title: "New Website",
    description:
      "Need a new website? Great, we can help with that we can help clarify and realize your vision for your new website.",
  },
  {
    icon: <Paintbrush className="w-6 h-6 text-purple-600" />,
    title: "Redesign an Existing Website",
    description:
      "Do you have a current website that needs to be updated? That's great because we specialize in website redesign. Please check out our portfolio to see the many before and after examples of redesigned websites.",
  },
  {
    icon: <Smartphone className="w-6 h-6 text-purple-600" />,
    title: "Mobile Responsive website",
    description:
      "Over 20% of all website traffic comes from mobile devices and that number is only growing. All of our sites we design and develop are fully mobile responsive and are designed to adapt for the iPhone, iPad and other mobile devices.",
  },
  {
    icon: <Monitor className="w-6 h-6 text-purple-600" />,
    title: "A beautiful Design",
    description:
      "We pride ourselves in designing beautiful and interesting websites. Check out our portfolio to view our work and judge for yourself.",
  },
  {
    icon: <Shield className="w-6 h-6 text-purple-600 " />,
    title: "Someone I Can trust",
    description:
      "We have over 50 five star reviews. Our reputation is our most valuable asset. We believe trust is something you must earn which is why we have our free mockup offer. Give us a try and we promise not to let you down.",
  },
];

const Marquee: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const controls = useAnimationControls();
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    controls.stop();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    controls.start({
      x: "-50%",
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      },
    });
  };
  return (
    <div
      className="relative flex overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="flex gap-8 py-4"
        animate={controls}
        initial={{ x: "0%" }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {children}
        {children}
      </motion.div>
    </div>
  );
};

export default function WhoWeAre() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [openPopover, setOpenPopover] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-black text-white  ">
      {/* Header Section start Here  */}
      <div>
        <Header />
      </div>
      <div className="  bg-gradient-to-b from-[#8C52FF] via-[#9A66FF] to-black overflow-hidden rounded-lg mt-2">
        <motion.div
          className=" mx-auto px-4  md:py-20 lg:py-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className=" mx-20">
            <motion.h1
              className="text-md md:text-5xl lg:text-7xl font-bold text-white/90  "
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
                <span className="block from-neutral-50">Inspiring Innovation,</span>
                <span className="block from-neutral-50">Transforming Futures</span>
            </motion.h1>
            <br />
            <br />
            <motion.p
              className="text-lg md:text-xl lg:text-2xl  text-[#fffff] leading-relaxed mt-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Unveil the essence of ByteUprise: a community-driven platform
              dedicated to empowering coders of all levels. Discover who we are
              and how we&apos;re shaping the future of coding education.
            </motion.p>
          </div>
        </motion.div>
        <MarqueeSection />
      </div>

      {/* Who Are You Section  Start Here  */}

      <main className="w-full  bg-black text-white ">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <motion.h1
            className="text-4xl md:text-4xl lg:text-4xl font-bold text-center mb-16 mt-20"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Who Are You?
          </motion.h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto lg:mt-12">
            {roles.map((role, index) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="flex flex-col items-center text-center space-y-6"
              >
                <Popover
                  open={openPopover === role.title}
                  onOpenChange={(open) =>
                    setOpenPopover(open ? role.title : null)
                  }
                >
                  <PopoverTrigger asChild>
                    <div
                      className="relative p-6 rounded-full bg- hover:bg-[#8C52FF]  bg-white   transition-colors cursor-pointer group "
                      onMouseEnter={() => setOpenPopover(role.title)}
                      onMouseLeave={() => setOpenPopover(null)}
                    >
                      <role.icon className="w-8 h-8 text-[#8C52FF] hover:text-[#8C52FF]  group-hover:text-white transition-colors" />
                    </div>
                  </PopoverTrigger>
                  <AnimatePresence>
                    {openPopover === role.title && (
                      <PopoverContent
                        side="right"
                        align="center"
                        sideOffset={20}
                        className="bg-white rounded-full text-black p-4 text-sm max-w-xs z-50"
                        forceMount
                      >
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-2"
                        >
                           <h2 className="text-lg font-semibold">{role.heading}</h2>
                    
                          {role.popupContent}
                        </motion.div>
                      </PopoverContent>
                    )}
                  </AnimatePresence>
                </Popover>
                <h2 className="text-2xl font-semibold">{role.title}</h2>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      {/* What are You Looking for Section Start Here  */}
      <div className="">
        <main className="min-h-screen bg-black text-white flex items-center justify-center py-20 mt-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <h1 className="text-4xl font-bold text-center mb-16 mt-20">
              What Are You Looking For?
            </h1>

            <div className="grid gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row items-start gap-6 sm:gap-12 p-4 mx-auto w-full max-w-5xl"
                >
                  {/* Icon and Title Container */}
                  <div className="flex items-center gap-3 sm:w-[200px] flex-shrink-0">
                    <div className="flex-shrink-0">{feature.icon}</div>
                    <h3 className="text-lg font-semibold leading-tight">
                      {feature.title}
                    </h3>
                  </div>

                  {/* Description Container */}
                  <div className="flex-1 min-w-0 sm:max-w-[900px]">
                    <p className="text-black py-3 px-5 rounded-lg hover:bg-[#8C52FF] to-[#9D6BFF] transition-colors duration-500   leading-relaxed bg-white hover:text-white">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>

      {/* When Do You need it by  Section Start Here  */}

      <div className="w-full bg-black text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-4xl font-bold text-center mb-16">
            When Do you need it by?
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {cards.map((card, index) => (
              <div
                key={index}
                className="relative group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative z-10 h-full from-black via-zinc-900 to-[#8C52FF]">
                  <div
                    className={`
                  rounded-xl   p-8 h-full min-h-[300px]
                  transition-all duration-500 ease-in-out
                  bg-gradient-to-br  border outline-yellow-50
                  ${
                    hoveredIndex === index
                      ? "from-black via-[#9D6BFF] to-[#8C52FF]"
                      : "from-black via-black  to-[#8C52FF]"
                  }
                `}
                  >
                    <div className="flex flex-col h-full">
                      <div className="mb-4">
                        <FileText className="w-8 h-8 text-white" />
                      </div>
                      <h2 className="text-xl font-semibold mb-4">
                        {card.title}
                      </h2>
                      <p className="text-white text-sm flex-grow">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Animated gradient background */}
                <div
                  className={`
                absolute inset-0 rounded-xl transition-opacity duration-500
                bg-gradient-to-br from-purple-600 via-[#9159FF] to-[#8C52FF] 
                opacity-0 group-hover:opacity-20 blur-xl
              `}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}
