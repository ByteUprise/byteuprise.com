"use client";
import React from "react";
import { FaRegBookmark } from "react-icons/fa";
import { MdWork, MdTimer} from "react-icons/md";
import Header from "@/components/Header/Header";
import Footer from "@/components/footer";
import ApplyNow from '@/components/Buttons/ApplyNow'
import ViewPath from '@/components/Buttons/ViewPath'
import Image from 'next/image'
import BrowseCourses from '@/components/Buttons/BrowseCourses';



const Domain: React.FC = () => {
    


    const skillColors: Record<
    string,
    { bgColor: string; textColor: string }
  > = {
        "React": {bgColor:"bg-yellow-400", textColor:"text-white"},
        "Node.js": {bgColor:"bg-purple-400", textColor:"text-white"},
        "Prototyping": {bgColor:"bg-green-500",textColor:"text-white"},
        "Kotlin": {bgColor:"bg-green-500", textColor:"text-white"},
        "Android SDK": {bgColor:"bg-orange-500", textColor:"text-white"},
        "Python": {bgColor:"bg-red-500",textColor:"text-white"},
        "TensorFlow":{ bgColor:"bg-pink-600",textColor:"text-white"},
        "Firebase": {bgColor:"bg-yellow-500", textColor:"text-white"},
        "SQL": {bgColor:"bg-green-600", textColor:"text-white"},
        "Figma": {bgColor:"bg-orange-500", textColor:"text-white"},
        "Mobile UI/UX": {bgColor:"bg-red-500", textColor:"text-white"},
        "User Research": {bgColor:"bg-purple-100", textColor:"text-purple-700"},
        "Machine Learning": {bgColor:"bg-blue-400", textColor:"text-white"},
        "ML Algorithms": {bgColor:"bg-green-500", textColor:"text-white"},
        "Flask": {bgColor:"bg-blue-200", textColor:"text-white"},
        "Git": {bgColor:"bg-red-400", textColor:"text-white"},
        "TypeScript": {bgColor:"bg-purple-400", textColor:"text-white"},
        "Vue.js": {bgColor:"bg-orange-500",textColor:"text-white"},
        "HTML/CSS": {bgColor:"bg-red-500", textColor:"text-white"},
        "JavaScript": {bgColor:"bg-green-400", textColor:"text-white"},
        
      };

const internships = [
    {
      title: 'Software Development Internship',
      category: 'Technology',
      duration: '12 weeks',
      positions: '20 positions available',
      description: 'A 12-week program designed for computer science students to gain practical experience in software development and engineering practices.',
      objectives: [
        'Master modern software development practices',
        'Build real-world applications',
        'Learn team collaboration and version control',
      ],
      skills: ['JavaScript', 'React', 'Node.js', 'Git'],
      image: '/ResourceFrame1.png',
    },
    {
      title: 'Android Development Internship',
      category: 'Mobile Dev',
      duration: '6 months',
      positions: '10 positions available',
      description: 'Learn Android app development, mobile UI/UX, and native application architecture.',
      objectives: [
        'Build native Android applications',
        'Implement material design principles',
        'Learn app deployment processes',
      ],
      skills: ['Kotlin', 'Android SDK', 'Mobile UI/UX', 'Firebase'],
      image: '/ResourceFrame2.png',
    },
    {
      title: 'Data Science Internship',
      category: 'Data Science',
      duration: '3 months',
      positions: '5 positions available',
      description: 'Work with big data, machine learning, and advanced analytics to derive meaningful insights.',
      objectives: [
        'Analyze large datasets',
        'Build predictive models',
        'Create data visualizations',
      ],
      skills: ['Python', 'Machine Learning', 'SQL'],
      image: '/ResourceFrame3.png',
    },
    {
      title: 'UI/UX Design Internship',
      category: 'Design',
      duration: '4 months',
      positions: '6 positions available',
      description: 'Learn user-centered design principles and create intuitive digital experiences.',
      objectives: [
        'Create user-centered designs',
        'Conduct user research',
        'Build interactive prototypes',
      ],
      skills: ['Figma', 'User Research', 'Prototyping'],
      image: '/ResourceFrame4.png',
    },
    {
      title: 'Artificial Intelligence Internship',
      category: 'AI/ML',
      duration: '6 months',
      positions: '8 positions available',
      description: 'Dive into machine learning, neural networks, and AI application development.',
      objectives: [
        'Develop ML models',
        'Implement AI algorithms',
        'Work on real AI projects',
      ],
      skills: ['Python', 'TensorFlow', 'ML Algorithms'],
      image: '/ResourceFrame5.png',
    },
    {
      title: 'Web Development Internship',
      category: 'Web Dev',
      duration: '4 months',
      positions: '15 positions available',
      description: 'Build modern, responsive websites using the latest web technologies.',
      objectives: [
        'Create responsive websites',
        'Learn modern frameworks',
        'Implement web best practices',
      ],
      skills: ['HTML/CSS', 'Vue.js', 'TypeScript'],
      image: '/ResourceFrame6.png',
    },
  ];

  const roadmaps = [
    {
      title: 'Web Development',
      description: 'Master frontend and backend technologies, from HTML/CSS to advanced frameworks and server architecture.',
      modules: '7 modules',
      image: '/RoadFrame1.png',
    },
    {
      title: 'Data Science',
      description: 'Learn data analysis, visualization, and statistical modeling using Python and industry-standard tools.',
      modules: '15 modules',
      image: '/RoadFrame2.png',
    },
    {
      title: 'Artificial Intelligence',
      description: 'Explore machine learning, deep learning, and neural networks with hands-on projects.',
      modules: '20 modules',
      image: '/RoadFrame3.png',
    },
  ];

  const materials = [
    {
      title: 'Modern JavaScript Fundamentals',
      category: 'Video Tutorial',
      duration: '2.5 hours',
      description: 'Master the core concepts of JavaScript with practical examples.',
      tagColor: 'bg-purple-600',
      image: '/MaterialFrame1.png',
    },
    {
      title: 'Responsive Web Design Guide',
      category: 'Article',
      duration: '15 min read',
      description: 'Learn to create websites that work on any       device.',
      tagColor: 'bg-green-500',
      image: '/MaterialFrame2.png',
    },
    {
      title: 'Data Visualization with D3.js',
      category: 'Exercise',
      duration: '4 exercises',
      description: 'Create interactive data visualizations for the web.',
      tagColor: 'bg-red-500',
      image: '/MaterialFrame3.png',
    },
  ];
  
  const books = [
    {
      title: "Clean Code: A Handbook",
      author: "Robert C. Martin",
      image: "/ResourceGroup1.png",
    },
    {
      title: "Full Stack Development",
      author: "John Smith",
      image:  "/ResourceGroup2.png",
    },
    {
      title: "UI/UX Design Principles",
      author: "Sarah Johnson",
      image:  "/ResourceGroup3.png",
    },
    {
      title: "Data Science Essentials",
      author: "Michael Brown",
      image:  "/ResourceGroup4.png",
    },
    {
      title: "Machine Learning Guide",
      author: "Emily Davis",
      image:  "/ResourceGroup5.png",
    },
    {
      title: "Cloud Computing",
      author: "David Wilson",
      image: "/ResourceGroup6.png",
    },
  ];

  return (
    <main className="bg-black text-white min-h-screen ">
          {/* Hero Section */}
         
         <Header/>
          
          <div className=" md:max-w-6xl max-w-xl md:h-[700px] md:mx-auto  bg-[url('/ResourcesBg.png')] bg-cover bg-center ">
          <button className=" text-lg dm-sans px-5 py-1 rounded-s-full rounded-e-full bg-[#8C52FF] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-[#8C52FF] transition-all duration-300 mt-[600px] md:ml-[100px] ml-[20px]">Get Started</button>
          <BrowseCourses/>
      
          </div>
<section>
          <div className=" bg-black text-white px-8 py-12">
      <h1 className="text-3xl font-bold text-center">Internship Programs</h1>
      <p className="text-center text-xl  mt-[20px] mb-8">
        Discover opportunities to gain hands-on experience and kickstart your career with<br></br> our industry-leading internship programs.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:w-[1500px]  md:ml-[150px] md:mt-[100px] ">
          {internships.map((internship, index)=> (
            <div
              key={index}
              className=" group relative flex flex-col gap-8  border-2 rounded-b-2xl border-gray-600   bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out "
            >
              <div className="realative z-10 ">
                <Image src={internship.image} alt='work' width={600} height={10} className="h-[250px]"></Image>
                <div className="flex flex-row  mt-[30px]">
            <div className=" px-3 py-1  rounded-full text-white bg-purple-500 ml-[50px]"><p className="text-4xs  ">{internship.category}</p></div>
            <p className="text-green-400 mt-1 md:ml-[130px] ml-[60px]">Accepting Applications</p></div>
            <h2 className="text-xl font-semibold mt-4 ml-[50px]">{internship.title}</h2>
            <p className="mt-4 ml-[50px] ">{internship.description}</p>
            <p className="text-8sm font-semibold mt-4 ml-[50px]">Key Objectives:</p>
            <ul className="mt-4 text-sm ml-[50px] ">
              {internship.objectives.map((objective, idx) => (
                <li key={idx} className="list-disc ml-4 marker:text-purple-500 ">{objective}</li>
              ))}
            </ul>
            <p className="mt-8 flex items-center ml-[50px]"><MdTimer className="mr-2 text-2xl text-purple-500" /> Duration: {internship.duration}</p>
            <p className="flex items-center"><MdWork className="mr-2 text-2xl text-purple-500 ml-[50px]"  />{internship.positions}</p>
            <p className="text-8sm font-semibold mt-[30px] ml-[50px]">Skills You&apos;ll Develop:</p>
            <div className="flex space-x-2 mt-[30px] ml-[50px]">
            {internship.skills.map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className={`px-3 py-1 rounded text-[12px] ${skillColors[tag]?.bgColor || "bg-gray-700"} ${skillColors[tag]?.textColor || "text-white"}`}
              >
                {tag}
              </span>
            ))}
          </div>
           <button className="ml-[100px] mb-[30px] md:text-lg"> <ApplyNow/></button>
          </div>
          </div>
          ))}
        </div>

    
    
    </div>
    </section>

   <section>

    <div className="min-h-screen bg-black text-white px-8 py-12">
      <h1 className="text-3xl font-bold text-center">Roadmaps</h1>
      <p className="text-center text-xl  mt-2 mb-8">
        Comprehensive guides that map out the learning path for various fields, such as web development,<br></br> data science, and AI, helping users navigate their career paths effectively.
      </p>
     
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:w-[1500px] md:ml-[150px] md:mt-[100px] ">
          {roadmaps.map((roadmap, index)=> (
            <div
              key={index}
              className=" group relative flex flex-col gap-8  border-2  border-gray-600   bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out "
            >
              <div className="realative z-10 ">
                <Image src={roadmap.image} alt='work' width={600} height={50}></Image>
                <div className='p-6'>
                <h1 className="text-white-400  text-[24px] font-bold mb-4">
                  {roadmap.title}
                </h1>
                <p className="text-white-300 mb-6">{roadmap.description}</p>
                <div className="flex flex-row"><p className="text-gray-400 mt-10">{roadmap.modules}</p>
              <button className=" md:ml-[180px] ml-[50px] "><ViewPath/>
                
              </button></div>
                </div>
              </div>
            </div>
          ))}
        </div>
    </div>
        
    </section> 

   <section>
    <div className="min-h-screen bg-black text-white px-8 py-12">
      <div className="md:flex md:flex-row flex flex-col md:ml-[150px]">
        <h1 className="text-3xl font-bold">Learning Materials</h1>
      <div className="flex space-x-4 mt-4 md:ml-[850px]">
        <button className="bg-gray-700 px-4 py-2 rounded-lg border border-gray-500 ">All Levels</button>
        <button className="bg-gray-700 px-4 py-2 rounded-lg">All Formats</button>
        <button className="bg-gray-700 px-4 py-2 rounded-lg">Any Duration</button>
      </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:w-[1500px] md:ml-[150px] mt-[50px]">
          {materials.map((material, index)=> (
            <div
              key={index}
              className=" group relative flex flex-col gap-8  border-2  border-gray-600   bg-gradient-to-br bg-[length:170%] hover:bg-[length:100%] from-black via-black to-[#8357DA] transition-all duration-300 ease-in-out "
            >
              <div className="realative z-10 ">
                <Image src={material.image} alt='work' width={600} height={50}></Image>
                <div className="p-6 mt-[30px]">
              <span className={`text-4xs px-4 py-3 rounded-full text-white ${material.tagColor}`}>{material.category}</span>
              <h2 className="text-xl font-semibold mt-[40px]">{material.title}</h2>
              <p className=" mt-2 ">{material.description}</p>
              <div className="md:flex md:flex-row mt-[20px]"><p className=" mt-2 ">{material.duration}</p>
              <span className="mt-2 ml-[330px] text-purple-600"><FaRegBookmark size={20} /></span></div>
            </div>
              </div>
            </div>
          ))}
        </div>
      
    </div>
    </section> 

    <div className="min-h-screen bg-black text-white px-10 py-10 md:ml-[140px]">
      <h1 className="text-3xl font-bold mb-6">E-Books Library</h1>
      <div className="overflow-x-auto whitespace-nowrap mt-[50px]">
        <div className="flex gap-14">
          {books.map((book, index) => (
            <div key={index} className="flex flex-col min-w-[200px]">
              <div className="relative w-48 h-64">
                <Image
                  src={book.image}
                  alt={book.title}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-lg shadow-lg"
                />
              </div>
              <h2 className="mt-4 text-lg font-semibold">{book.title}</h2>
              <p className="text-gray-400">{book.author}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
         <Footer/>
         
         </main>
  );
};

export default Domain;
