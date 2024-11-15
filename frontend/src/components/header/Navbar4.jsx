
const Navbar4 = () => {
    return (
        <div className=" inline-block  group py-5">
          <span className="group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">
            Who We Are
          </span>{" "}
          <i className="bi bi-chevron-down"></i>
          <div className="absolute w-screen overflow-x-hidden min-h-[70vh] left-0 top-[100%] border-b-[1px] border-t-[1px] border-[#8C52FF] roboto-regular bg-[#202020] hidden  group-hover:block hover:block text-[#bbbb] px-12">
            <h2 className=" py-5 font-bold text-3xl text-white">
              Who We Are
            </h2>
            <div className="flex justify-start overflow-x-hidden">
              <div className=" w-1/3 pe-16">
                <h3 className=" uppercase text-[#8C52FF] text-lg">
                  About Us
                </h3>
                {['About ByteUprise', 'Why ByteUprise Internship', 'Our Team', 'Our Stats' ].map((item, index) => {
                  return (
                    
                      <h2 key={index} className=" text-xl hover:text-[#8C52FF] cursor-pointer">
                        {item}
                      </h2>
                      
                  );
                })}
              </div>
              <div className=" w-1/3 pe-16">
              <h3 className=" uppercase text-[#8C52FF] text-lg">
                  Team
                </h3>
              {[ 'Team','Culture' ].map((item, index) => {
                  return (
                    
                      <h2 key={index} className=" text-xl hover:text-[#8C52FF] cursor-pointer">
                        {item}
                      </h2>
                      
                  );
                })}
                
              </div>
    
            </div>
          </div>
        </div>
      );
}

export default Navbar4