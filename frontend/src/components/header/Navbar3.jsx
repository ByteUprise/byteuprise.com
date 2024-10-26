
const Navbar3 = () => {
    
  return (
    <>
        <div className=" inline-block  group py-5"  >
        <span className="group-hover:text-[#8C52FF] tracking-[-0.23px] cursor-pointer">Our Insights</span> <i className="bi bi-chevron-down"></i>
            <div className="absolute w-[100vw]  h-[70vh] left-0 top-[100%]  px-14  border-b-[1px] border-t-[1px] border-[#8C52FF] roboto-regular bg-[#202020] hidden  group-hover:block hover:block ">
                <h2 className=" py-5 font-bold text-3xl">Our Insights</h2>
                <div className="flex justify-between w-full ">
                    <div>
                        <h3 className=" uppercase text-[#8C52FF] text-lg">Blog</h3>
                        <ul>
                            <li className="pb-2 text-2xl">Industry trends</li>
                            <li className="pb-2 text-2xl">Coding Tutorials</li>
                            <li className="pb-2 text-2xl">Career Advice & More</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className=" uppercase text-[#8C52FF] text-lg">Resources</h3>
                        <ul>
                            <li className="pb-2 text-2xl">eBooks</li>
                            <li className="pb-2 text-2xl">PDF Guides</li>
                            <li className="pb-2 text-2xl leading-6">Templates and other <br />educational materials</li>
                        </ul>
                    </div>
                    <div>
                        <h3 className=" uppercase text-[#8C52FF] text-lg">Success Stories</h3>
                        <div className="grid grid-cols-3 gap-4 pt-1">
                            <div className=" w-48 rounded-lg overflow-hidden "><img src="/src/assets/images/success-stories.JPG" alt="" /></div>
                            <div className=" w-48 rounded-lg overflow-hidden "><img src="/src/assets/images/success-stories.JPG" alt="" /></div>
                            <div className=" w-48 rounded-lg overflow-hidden "><img src="/src/assets/images/success-stories.JPG" alt="" /></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default Navbar3