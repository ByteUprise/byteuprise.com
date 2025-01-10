import { FC } from 'react';

interface BlogPost {
  id: number;
  title: string;
  description: string;
}

interface Resource {
  id: number;
  title: string;
  description: string;
}

interface SuccessStory {
  id: number;
  text: string;
}

const Navbar3: FC = () => {
  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: "Industry trends",
      description: "In-depth articles on the latest trends in web development, machine learning, digital marketing, AI, cybersecurity, and more. These articles provide forecasts on how these industries are evolving.",
    },
    {
      id: 2,
      title: "Coding Tutorials",
      description: "Practical, step-by-step coding guides covering everything from front-end web development (HTML, CSS, JavaScript) to complex machine learning algorithms and [Python](https://www.python.org/) programming",
    },
    {
      id: 3,
      title: "Career Advice",
      description: "Articles offering tips on entering tech fields, acing interviews, building resumes, advancing skills, and finding internships or job opportunities",
    },
    {
      id: 4,
      title: "Tech News",
      description: "Updates on new technologies, tools, and software that are shaping the industry",
    },
  ];

  const resources: Resource[] = [
    {
      id: 1,
      title: "Internship Tracks",
      description: "Detailed outlines of various internship programs, including objectives, skills developed, and outcomes.",
    },
    {
      id: 2,
      title: "Roadmaps",
      description: "Comprehensive guides that map out the learning path for various fields, such as web development, data science, and AI, helping users navigate their career paths effectively.",
    },
    {
      id: 3,
      title: "Learning Materials",
      description: "Curated resources, such as articles, videos, and exercises, to supplement learning in specific areas.",
    },
    {
      id: 4,
      title: "E-Books",
      description: "In-depth resources on topics like web development, machine learning, and digital marketing that users can download for free.",
    },
  ];

  const successStories: SuccessStory[] = [
    { id: 1, text: "Intern Testimonials" },
    { id: 2, text: "Client Case Studies" },
    { id: 3, text: "Webinars & Workshops" },
    { id: 4, text: "FAQs" },
  ];

  return (
    <div className="relative group py-6">
      <span className="text-lg group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
        Our Insights
      </span>
      <img
        src="/icon/Expand Arrow.png"
        className="inline-block w-4 ml-2 group-hover:-rotate-180 duration-300"
        alt=""
      />
      <div className="absolute w-screen left-1/2 -translate-x-1/2 top-full border-b border-t border-[#8C52FF] bg-[#202020] hidden group-hover:block hover:block text-[#bbbb]">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <h2 className="text-4xl font-bold text-white mb-8">
            Our Insights
          </h2>
          <div className="flex justify-between gap-12">
            <div className="flex-1">
              <h3 className="uppercase text-[#8C52FF] text-xl font-medium mb-6">
                Blog
              </h3>
              <div className="space-y-6">
                {blogPosts.map((item) => (
                  <div key={item.id} className="group/item cursor-pointer">
                    <h2 className="text-2xl group-hover/item:text-[#8C52FF] transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-sm mt-2 leading-relaxed text-[#bbbb]/80">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1">
              <h3 className="uppercase text-[#8C52FF] text-xl font-medium mb-6">
                Resources
              </h3>
              <div className="space-y-6">
                {resources.map((item) => (
                  <div key={item.id} className="group/item cursor-pointer">
                    <h2 className="text-2xl group-hover/item:text-[#8C52FF] transition-colors">
                      {item.title}
                    </h2>
                    <p className="text-sm mt-2 leading-relaxed text-[#bbbb]/80">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1">
              <h3 className="uppercase text-[#8C52FF] text-xl font-medium mb-6">
                Success Stories
              </h3>
              <div className="space-y-4">
                {successStories.map((item) => (
                  <div
                    key={item.id}
                    className="text-2xl group/item cursor-pointer hover:text-[#8C52FF] transition-colors"
                  >
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar3;