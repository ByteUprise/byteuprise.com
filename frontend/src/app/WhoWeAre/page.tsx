"use client";
import { useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { Layout, FileCode, Smartphone, Palette, Shield } from "lucide-react";
import MarqueeSection from "@/components/marquee-section";
import { FileText } from "lucide-react";
import { LineChartIcon as ChartLine, User2, Volume2 } from "lucide-react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

const roles = [
  {
    title: "Business Owner",
    icon: ChartLine,
    description:
      "Perfect for entrepreneurs and business leaders looking to grow their online presence and manage their digital operations effectively.",
  },
  {
    title: "In Charge of Marketing",
    icon: Volume2,
    description:
      "Ideal for marketing professionals who need powerful tools to create and manage successful digital marketing campaigns.",
  },
  {
    title: "Website Administrator",
    icon: User2,
    description:
      "Built for technical professionals who manage website infrastructure, security, and performance optimization.",
  },
];

interface Role {
  icon: React.ReactNode;
  title: string;
  description: string;
  responsibilities: string[];
}

interface Option {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const options: Option[] = [
  {
    icon: <Layout className="w-10 h-10" />,
    title: "New Website",
    description:
      "Need a new website? Great, we can help with that we can help clarify and realize your vision for your new website.",
  },
  {
    icon: <FileCode className="w-10 h-10" />,
    title: "Redesign an Existing Website",
    description:
      "Do you have a current website that needs to be updated? That's great because we specialize in website redesign. Please check out our portfolio to see the many before and after examples of redesigned websites.",
  },
  {
    icon: <Smartphone className="w-10 h-10" />,
    title: "Mobile Responsive website",
    description:
      "Over 20% of all website traffic comes from mobile devices and that number32e is only growing. All of teh sites we design and develop are fully mobile responsive and are designed to adapt for the iPhone, iPad and other mobile devices.",
  },
  {
    icon: <Palette className="w-10 h-10" />,
    title: "A beautiful Design",
    description:
      "We pride ourselves in designing beautiful and interesting websites. Check out our portfolio to view our work and judge for yourself.",
  },
  {
    icon: <Shield className="w-10 h-10" />,
    title: "Someone I Can trust",
    description:
      "We have over 50 five star reviews. Our reputation is our most valuable asset. We believe trust is something you must earn which is why we have our free mockup offer. Give us a try and we promise not to let you down.",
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
const services = [
  {
    label: "New Website",
    description:
      "Need a new website? We can help you clarify and realize your vision.",
  },
  {
    label: "Redesign an Existing Website",
    description:
      "We specialize in updating websites. Check our portfolio for examples.",
  },
  {
    label: "Mobile Responsive Website",
    description:
      "Our websites are fully mobile responsive and adapt to all devices.",
  },
  {
    label: "A Beautiful Design",
    description: "We design beautiful and interesting websites. View our work!",
  },
  {
    label: "Someone I Can Trust",
    description:
      "With over 50 five-star reviews, we promise quality and trust.",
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
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-black text-white  ">
      {/* Header Section start Here  */}

      <div className="bg-[#8C52FF] text-black font-extrabold rounded-lg mx-4 sm:mx-8 p-4 mb-8">
        <h2 className="text-xl font-semibold">Who We Are</h2>
      </div>
      <div className="  bg-gradient-to-b from-[#8C52FF] via-[#9A66FF] to-black overflow-hidden rounded-lg  ">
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
              <span className="block from-neutral-50 ">Empowering Coders,</span>
              <span className="block from-neutral-50">Enabling Dreams</span>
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

      <h1 className="text-4xl font-bold text-center mb-16 mt-20">
        What Are You ?
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-36 sm:gap-3 lg:gap-2 justify-items-center md:mx-72">
        {roles.map((role) => (
          <HoverCard key={role.title} openDelay={200}>
            <HoverCardTrigger asChild>
              <button className="group flex flex-col items-center gap-2 sm:gap-3 transition-transform hover:scale-105">
                <div className="relative rounded-full bg-white p-2 sm:p-3 aspect-square">
                  <role.icon
                    className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-violet-600 group-hover:text-white transition-colors"
                    strokeWidth={1.5}
                  />
                  <div className="absolute inset-0 rounded-full bg-violet-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 rounded-full flex items-center justify-center">
                    <role.icon
                      className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-violet-600 group-hover:text-white transition-colors"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
                <span className="text-base sm:text-lg font-medium text-center">
                  {role.title}
                </span>
              </button>
            </HoverCardTrigger>
            <HoverCardContent className="w-64 sm:w-72 lg:w-80 bg-white backdrop-blur-lg border-white/20 text-black">
              <div className="flex justify-between space-x-4">
                <div className="space-y-1">
                  <h4 className="text-base sm:text-lg font-semibold">
                    {role.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {role.description}
                  </p>
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
        ))}
      </div>

      {/* What are You Looking for Section Start Here  */}

      <div className="w-full bg-black py-16 px-4 sm:px-6 lg:px-8 md:mt-32 ">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-16 mt-9">
            What Are You Looking For?
          </h1>
          <div className="py-4 space-y-7 ">
            {options.map((option, index) => (
              <div
                key={index}
                className="group "
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <div className="flex items-start gap-6 relative">
                  {/* Icon container */}
                  <div
                    className={`
                  flex-shrink-0 w-14 h-14 rounded-lg 
                  flex items-center justify-center
                   text-[#8C52FF]
                  transition-all duration-300
                `}
                  >
                    {option.icon}
                  </div>
                  <h2 className="text-lg">{option.title}</h2>
                  {/* Content container */}
                  <div
                    className={`
                  flex-grow p-3 rounded-lg
                  transition-all duration-300
                  ${
                    activeIndex === index
                      ? "bg-[#8C52FF] text-black"
                      : "bg-white text-black"
                  }
                `}
                  >
                    <div className="">
                      <p
                        className={`
                    transition-colors duration-300  text-md
                  `}
                      >
                        {option.description}
                      </p>
                    </div>
                  </div>

                  {/* Gradient border effect */}
                  <div
                    className={`
                  absolute inset-0 -z-10 rounded-lg
                  transition-opacity duration-300
                  bg-gradient-to-r from-[#AE85FF] to-[#8C52FF]
                  opacity-0 group-hover:opacity-100
                  blur-sm
                `}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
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
                  rounded-xl p-6 h-full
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
    </div>
  );
}
