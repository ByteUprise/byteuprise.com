const Navbar1 = () => {
  return (
    <div className=" inline-block  group py-5">
      <span className="group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
        Program We Offer
      </span>{" "}
      <i className="bi bi-chevron-down"></i>
      <div className="absolute max-w-screen overflow-x-hidden min-h-[80vh] left-0 top-[100%] border-b-[1px] border-t-[1px] border-[#8C52FF] roboto-regular bg-[#202020] hidden  group-hover:block hover:block text-[#bbbb]  px-12">
        <h2 className=" py-5 font-bold text-3xl text-white">
          Program We Offer
        </h2>
        <div className="flex justify-between w-full">
          <div className=" w-1/3 pe-16">
            <h3 className=" uppercase text-[#8C52FF] text-lg">
              Internship Packages
            </h3>
            {[
              {
                title: "Essential Plan",
                description:
                  "A short-term program ideal for gaining basic exposure and hands-on experience in specific domains",
              },
              {
                title: "Web Development",
                description:
                  "A medium-term internship offering a more in-depth learning experience, including real-world projects.",
              },
              {
                title: "Mastery Plan",
                description:
                  "A comprehensive program designed for those who want to develop significant expertise through long-term projects and mentorship",
              },
            ].map((item, index) => {
              return (
                <div key={index}>
                  <h2 className=" text-xl hover:text-[#8C52FF] cursor-pointer">
                    {item.title}
                  </h2>
                  <p className="roboto-regular text-[11px] pb-2">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
          <div className=" w-1/3 pe-16">
            <h3 className=" uppercase text-[#8C52FF] text-lg">
              Internship Domains
            </h3>
            <div>
              {[
                "Web Development",
                "Software Development",
                "Android Development",
                "Machine Learning",
                "Data Science",
                "Cyber Security",
                "Java Programming",
                "Python Programming",
                "UI/UX Design",
                "Artificial Intelligence",
              ].map((item, index) => (
                <h2
                  key={index}
                  className="text-xl pt-1 hover:text-[#8C52FF] cursor-pointer"
                >
                  {item}
                </h2>
              ))}
            </div>
          </div>
          <div className=" w-1/3 pe-16">
            <h3 className=" uppercase text-[#8C52FF] text-lg">
              Trainings & Learning Programs
            </h3>
            <div>
              {[
                {
                  title: "web Development",
                  description:
                    "Learn front-end and back-end coding skills to build functional websites.",
                },
                {
                  title: "Data Science AI(Artificial Intelligence)",
                  description:
                    "Dive into artificial intelligence technologies, from machine learning to AI-driven solutions",
                },
                {
                  title: "Full Stack Development",
                  description:
                    "Comprehensive training in front-end and back-end for full web applications",
                },
              ].map((item, index) => {
                return (
                  <div key={index}>
                    <h2 className=" text-xl hover:text-[#8C52FF] cursor-pointer">
                      {item.title}
                    </h2>
                    <p className="roboto-regular text-[11px] pb-2">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar1;
