import Link from "next/link";
import { FC } from "react";
import Image from "next/image";

interface BlogPost {
  id: number;
  title: string;
  description: string;
  link: string; // Added link property
}

interface Resource {
  id: number;
  title: string;
  description: string;
  link: string; // Added link property
}

interface SuccessStory {
  id: number;
  text: string;
  link: string; // Added link property
}

const Navbar3: FC = () => {
  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: "Industry trends",
      description:
        "In-depth articles on the latest trends in web development, machine learning, digital marketing, AI, cybersecurity, and more. These articles provide forecasts on how these industries are evolving.",
      link: "/industry-trends", // Added link
    },
    {
      id: 2,
      title: "Coding Tutorials",
      description:
        "Practical, step-by-step coding guides covering everything from front-end web development (HTML, CSS, JavaScript) to complex machine learning algorithms and Python programming",
      link: "/coding-tutorials", // Added link
    },
    {
      id: 3,
      title: "Career Advice",
      description:
        "Articles offering tips on entering tech fields, acing interviews, building resumes, advancing skills, and finding internships or job opportunities",
      link: "/career-advice", // Added link
    },
    {
      id: 4,
      title: "Tech News",
      description:
        "Updates on new technologies, tools, and software that are shaping the industry",
      link: "/tech-news", // Added link
    },
  ];

  const resources: Resource[] = [
    {
      id: 1,
      title: "Internship Tracks",
      description:
        "Detailed outlines of various internship programs, including objectives, skills developed, and outcomes.",
      link: "/internship-tracks", // Added link
    },
    {
      id: 2,
      title: "Roadmaps",
      description:
        "Comprehensive guides that map out the learning path for various fields, such as web development, data science, and AI, helping users navigate their career paths effectively.",
      link: "/roadmaps", // Added link
    },
    {
      id: 3,
      title: "Learning Materials",
      description:
        "Curated resources, such as articles, videos, and exercises, to supplement learning in specific areas.",
      link: "/learning-materials", // Added link
    },
    {
      id: 4,
      title: "E-Books",
      description:
        "In-depth resources on topics like web development, machine learning, and digital marketing that users can download for free.",
      link: "/ebooks", // Added link
    },
  ];

  const successStories: SuccessStory[] = [
    { id: 1, text: "Intern Testimonials", link: "/intern-testimonials" }, // Added link
    { id: 2, text: "Client Case Studies", link: "/client-case-studies" }, // Added link
    { id: 3, text: "Webinars & Workshops", link: "/webinars-workshops" }, // Added link
    { id: 4, text: "FAQs", link: "/faqs" }, // Added link
  ];

  return (
    <div className="inline-block group py-5">
      <span className="group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
        Our Insights
      </span>{" "}
      <Image
        src="/images/Expand Arrow.png"
        className="inline-block w-4 group-hover:-rotate-180 duration-300"
        alt="img"
        width={25}
        height={25}
      />
      <div className="absolute w-full left-0 top-[100%] min-h-[90vh] border-b-[1px] border-t-[1px] border-[#8C52FF] roboto-regular bg-[#202020] hidden group-hover:block hover:block text-[#bbbb] px-4 md:px-12">
        <h2 className="py-5 font-bold text-2xl md:text-3xl text-white">
          Our Insights
        </h2>
        <div className="flex flex-col md:flex-row justify-start w-full gap-4 md:gap-8">
          <div className="w-full md:w-1/3 pe-4 md:pe-16">
            <h3 className="uppercase text-[#8C52FF] text-lg pb-1">Blog</h3>
            {blogPosts.map((item) => (
              <div key={item.id} className="mb-4">
                <a
                  href={item.link}
                  className="text-[1.25rem] md:text-2xl hover:text-[#8C52FF] cursor-pointer"
                >
                  {item.title}
                </a>
                <p className="roboto-regular text-[12px] md:text-[11px] pb-2">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="w-full md:w-1/3 pe-4 md:pe-16">
            <h3 className="uppercase text-[#8C52FF] text-lg pb-1">Resources</h3>
            {resources.map((item) => (
              <div key={item.id} className="mb-4">
                <a
                  href={item.link}
                  className="text-[1.25rem] md:text-2xl hover:text-[#8C52FF] cursor-pointer"
                >
                  {item.title}
                </a>
                <p className="roboto-regular text-[12px] md:text-[11px] pb-2">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="w-full md:w-1/3 pe-4 md:pe-16">
            <Link href={"/SuccessStories"}>
              <h3 className="uppercase text-[#8C52FF] text-lg pb-1">
                Success Stories
              </h3>
            </Link>

            <ul className="space-y-2">
              {successStories.map((item) => (
                <li
                  key={item.id}
                  className="text-[1.25rem] md:text-2xl hover:text-[#8C52FF] cursor-pointer"
                >
                  <a href={item.link}>{item.text}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar3;
