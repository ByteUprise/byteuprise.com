
const Navbar3 = () => {
    
  return (

        <div className=" inline-block  group py-5"  >
        <span className="group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">Our Insights</span> <i className="bi bi-chevron-down"></i>
            <div className="absolute max-w-screen overflow-x-hidden h-[80vh] left-0 top-[100%] border-b-[1px] border-t-[1px] border-[#8C52FF] roboto-regular bg-[#202020] hidden  group-hover:block hover:block text-[#bbbb]  px-12">
                <h2 className=" py-5 font-bold text-3xl text-white">Our Insights</h2>
                <div className="flex justify-between w-full">
                    <div className=" w-1/3 pe-16">
                        <h3 className=" uppercase text-[#8C52FF] text-lg">Blog</h3>
                        <div>
                            <h2 className=" text-xl hover:text-[#8C52FF] cursor-pointer">Industry trends</h2>
                            <p className="roboto-regular text-[11px] pb-2">In-depth articles on the latest trends in web development, machine learning, digital marketing, AI, cybersecurity, and more. These articles provide forecasts on how these industries are evolving.</p>

                        </div>
                        <div>
                            <h2 className=" text-xl hover:text-[#8C52FF] cursor-pointer">Coding Tutorials</h2>
                            <p className="roboto-regular text-[11px] pb-2">Practical, step-by-step coding guides covering everything from front-end web development (HTML, CSS, JavaScript) to complex machine learning algorithms and Python programming</p>

                        </div>
                        <div>
                            <h2 className=" text-xl hover:text-[#8C52FF] cursor-pointer">Career Advice</h2>
                            <p className="roboto-regular text-[11px] pb-2">Articles offering tips on entering tech fields, acing interviews, building resumes, advancing skills, and finding internships or job opportunities</p>

                        </div>
                        <div>
                            <h2 className="text-xl hover:text-[#8C52FF] cursor-pointer">Tech News</h2>
                            <p className="roboto-regular text-[11px] pb-2">Updates on new technologies, tools, and software that are shaping the industry</p>

                        </div>    
                    </div>
                    <div className=" w-1/3 pe-16">
                        <h3 className=" uppercase text-[#8C52FF] text-lg">Resources</h3>
                        <div>
                            <h2 className="text-xl hover:text-[#8C52FF] cursor-pointer">Industry trends</h2>
                            <p className="roboto-regular text-[11px] pb-2">In-depth articles on the latest trends in web development, machine learning, digital marketing, AI, cybersecurity, and more. These articles provide forecasts on how these industries are evolving.</p>

                        </div>
                        <div>
                            <h2 className="text-xl hover:text-[#8C52FF] cursor-pointer">Coding Tutorials</h2>
                            <p className="roboto-regular text-[11px] pb-2">Practical, step-by-step coding guides covering everything from front-end web development (HTML, CSS, JavaScript) to complex machine learning algorithms and Python programming</p>

                        </div>
                        <div>
                            <h2 className="text-xl hover:text-[#8C52FF] cursor-pointer">Career Advice</h2>
                            <p className="roboto-regular text-[11px] pb-2">Articles offering tips on entering tech fields, acing interviews, building resumes, advancing skills, and finding internships or job opportunities</p>

                        </div>
                        <div>
                            <h2 className="text-xl hover:text-[#8C52FF] cursor-pointer">Tech News</h2>
                            <p className="roboto-regular text-[11px] pb-2">Updates on new technologies, tools, and software that are shaping the industry</p>

                        </div> 
                    </div>
                    <div className=" w-1/3 pe-16">
                        <h3 className=" uppercase text-[#8C52FF] text-lg">Success Stories</h3>
                        <ul>
                            <li className="text-xl hover:text-[#8C52FF] cursor-pointer">Intern Testimonials</li>
                            <li className="text-xl hover:text-[#8C52FF] cursor-pointer">Client Case Studies</li>
                            <li className="text-xl hover:text-[#8C52FF] cursor-pointer">Webinars & Workshops</li>
                            <li className="text-xl hover:text-[#8C52FF] cursor-pointer">FAQs</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    
  )
}

export default Navbar3