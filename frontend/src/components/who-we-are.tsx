"use client";
import { useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { Layout, FileCode, Smartphone, Palette, Shield } from "lucide-react";
import { FileText } from "lucide-react";
import { Twitter, Github, Linkedin, Youtube, Instagram } from "lucide-react";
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
    icon: <Layout className="w-6 h-6" />,
    title: "New Website",
    description:
      "Need a new website? Great, we can help with that we can help clarify and realize your vision for your new website.",
  },
  {
    icon: <FileCode className="w-6 h-6" />,
    title: "Redesign an Existing Website",
    description:
      "Do you have a current website that needs to be updated? That's great because we specialize in website redesign. Please check out our portfolio to see the many before and after examples of redesigned websites.",
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Mobile Responsive website",
    description:
      "Over 20% of all website traffic comes from mobile devices and that number32e is only growing. All of teh sites we design and develop are fully mobile responsive and are designed to adapt for the iPhone, iPad and other mobile devices.",
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: "A beautiful Design",
    description:
      "We pride ourselves in designing beautiful and interesting websites. Check out our portfolio to view our work and judge for yourself.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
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

// Marquee Tag

type SocialItemProps = {
  icon: React.ElementType;
  name: string;
};
const socialItems: SocialItemProps[] = [
  { icon: Twitter, name: "Twitter" },
  { icon: Github, name: "Github" },
  { icon: Linkedin, name: "LinkedIn" },
  { icon: Youtube, name: "YouTube" },
  { icon: Instagram, name: "Instagram" },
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

const SocialItem: React.FC<SocialItemProps> = ({ icon: Icon, name }) => (
  <div className="flex items-center gap-2 text-white/70 hover:text-white/90 transition-colors">
    <Icon className="w-5 h-5" />
    <span className="text-sm font-medium">{name}</span>
  </div>
);
export default function WhoWeAre() {
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-black text-white ">
      {/* Header */}
      <div className="bg-[#8C52FF] text-black font-extrabold rounded-lg mx-4 sm:mx-8 p-4 mb-8">
        <h2 className="text-xl font-semibold">Who We Are</h2>
      </div>
      <div className="min-h-screen mx-10 bg-gradient-to-b from-[#8C52FF] via-[#9159FF] to-[#E4D5FF] overflow-hidden rounded-lg  ">
        <motion.div
          className=" mx-auto px-4  md:py-20 lg:py-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className=" ">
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
              className="text-lg md:text-xl lg:text-2xl from-neutral-50 leading-relaxed "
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
        {/* Marquee Section  */}

        <motion.div
          className=" bg-black/10 backdrop-blur-sm bottom-0 mt- "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
        >
          <Marquee>
            {socialItems.map((item, index) => (
              <div key={index} className="px-4">
                <SocialItem {...item} />
              </div>
            ))}
          </Marquee>
        </motion.div>
      </div>
      <h1 className="text-4xl font-bold text-center mb-16 mt-8">
        What Are You ?
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {roles.map((role) => (
          <HoverCard key={role.title} openDelay={200}>
            <HoverCardTrigger asChild>
              <button className="group flex flex-col items-center gap-4 transition-transform hover:scale-105">
                <div className="relative rounded-full bg-white p-8 aspect-square">
                  <role.icon
                    className="w-12 h-12 text-violet-600 group-hover:text-white transition-colors"
                    strokeWidth={1.5}
                  />
                  <div className="absolute inset-0 rounded-full bg-violet-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-0 rounded-full flex items-center justify-center">
                    <role.icon
                      className="w-12 h-12 text-violet-600 group-hover:text-white transition-colors"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
                <span className="text-xl font-medium text-center">
                  {role.title}
                </span>
              </button>
            </HoverCardTrigger>
            <HoverCardContent className="w-80 bg-white backdrop-blur-lg border-white/20">
              <div className="flex justify-between space-x-4">
                <div className="space-y-1">
                  <h4 className="text-lg font-semibold">{role.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {role.description}
                  </p>
                </div>
              </div>
            </HoverCardContent>
          </HoverCard>
        ))}
      </div>
      <br />
      <br />
      <br />
      <div className="min-h-screen bg-black py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-16">
            What Are You Looking For?
          </h1>

          <div className="space-y-6">
            {options.map((option, index) => (
              <div
                key={index}
                className="group relative"
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <div className="flex items-start gap-6 relative">
                  {/* Icon container */}
                  <div
                    className={`
                  flex-shrink-0 w-12 h-12 rounded-lg 
                  flex items-center justify-center
                  transition-all duration-300
                  ${
                    activeIndex === index
                      ? "bg-gradient-to-r from-purple-600 to-[#8C52FF] text-white"
                      : "bg-white text-purple-400"
                  }
                `}
                  >
                    {option.icon}
                  </div>

                  {/* Content container */}
                  <div
                    className={`
                  flex-grow p-3 rounded-lg
                  transition-all duration-300
                  ${
                    activeIndex === index
                      ? "bg-[#8C52FF] "
                      : " bg-white text-white"
                  }
                `}
                  >
                    <h3
                      className={`
                    text-lg font-semibold mb-2
                    transition-colors duration-300
                    ${activeIndex === index ? "text-black" : "text-white"}
                  `}
                    >
                      {option.title}
                    </h3>
                    <p
                      className={`
                    transition-colors duration-300
                    ${activeIndex === index ? "text-black" : "text-black"}
                  `}
                    >
                      {option.description}
                    </p>
                  </div>

                  {/* Gradient border effect */}
                  <div
                    className={`
                  absolute inset-0 -z-10 rounded-lg
                  transition-opacity duration-300
                  bg-gradient-to-r from-purple-600 to-purple-800
                  opacity-0 group-hover:opacity-100
                  blur-sm
                `}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="min-h-screen bg-black text-white py-16 px-4 sm:px-6 lg:px-8">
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
                  <div className="relative z-10 h-full">
                    <div
                      className={`
                  rounded-xl p-6 h-full
                  transition-all duration-500 ease-in-out
                  bg-gradient-to-br
                  ${
                    hoveredIndex === index
                      ? "from-black via-purple-900/50 to-[#8C52FF]"
                      : "from-zinc-900 to-black"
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
                        <p className="text-gray-400 text-sm flex-grow">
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
    </div>
  );
}
