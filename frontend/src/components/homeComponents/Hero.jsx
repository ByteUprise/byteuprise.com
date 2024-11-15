import { useCallback, useEffect, useRef, useState } from "react"

const Hero = () => {
  const [hover, setHover] = useState(false);
  const buttonRefs = useRef({});

  const parallax = useCallback((e) => {
    const buttons = Object.values(buttonRefs.current);
    buttons.forEach((button) => {
      const x = (e.clientX / window.innerWidth) * 100/2;
      const y = (e.clientY / window.innerHeight) * 100/2;
      button.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  }, []);

  useEffect(() => {
    document.addEventListener("mousemove", parallax);
    return () => document.removeEventListener("mousemove", parallax);
  }, [parallax]);


  
  return (
    <div className="relative w-full h-screen border-t-[1px] border-t-[#8357DA]">
      <section className="pt-20 ps-10">
        <h1 className=" uppercase text-5xl font-bold inter-800">CONNECTING YOU TO THE <span className="inter-100-italic">WORLD</span>,<br /> ONE TINY <span className="inter-100-italic">BYTE </span>AT A TIME!</h1>
        <p className="pt-10 inter-100">Embark on a transformative journey with ByteUprise <br /> Dreams evolve into skills, aspirations flourish into expertise. <br />Join us, where visionary paths converge into real-world mastery.</p>
        <div className="flex py-10">
            <button className="border-[1.5px] border-y-[#8357DA] rounded-2xl  text-[#8357DA]  px-5 text-xs py-2 mr-6" >Read More</button>
            <button
className="transition ease-in-out duration-300 border-[1.5px] border-zinc-500 rounded-2xl px-4 text-xs py-2 hover:bg-[#b69fe3] "
onMouseEnter={() => setHover(true)}
onMouseLeave={() => setHover(false)}
> 
Contact Us
<i className={`bi bi-arrow-right transition ease-in-out duration-150 ${hover ? "inline-block" : "hidden"}`} />
</button>


        </div>
        <div className="flex items-center border-[1.5px] border-[#8357DA] rounded-s-3xl rounded-e-3xl w-[22rem] py-3 ">
          <section className=" relative w-36 ms-3 ">
              <div className=" rounded-full w-8 h-8 border-[1px] content-center bg-red-400 absolute left-0 top-[-16px]"></div>
              <div className=" rounded-full w-8 h-8 border-[1px] content-center bg-blue-400 absolute left-4 top-[-16px] "></div>
              <div className=" rounded-full w-8 h-8 border-[1px] content-center bg-yellow-400 absolute left-8 top-[-16px]"></div>
              <div className=" rounded-full w-8 h-8 border-[1px] content-center bg-green-400 absolute left-12 top-[-16px]"></div>
              <div className=" rounded-full w-8 h-8 border-[1px] content-center bg-lime-50 absolute left-16 top-[-16px]"></div>
              <div className=" rounded-full w-8 h-8 border-[1px] content-center bg-lime-300 absolute left-20 top-[-16px]"></div>
          </section>
          <section><h3>10,000+ Happy Students</h3></section>
        </div>
      </section>
      <section className=" absolute top-[300px] left-[800px] inter-800" >
         <h1 className=" text-4xl py-3 px-8 border-2 rounded-s-[30px] rounded-e-[30px] border-dashed">Internships</h1>
         <button ref={(ref) => (buttonRefs.current["software"] = ref)} className=" transition ease-in-out duration-300 absolute px-5 py-2 border-[1.5px] rounded-s-2xl rounded-e-2xl top-[-10px] text-xs inter-100-bold left-[-250px] hover:text-[#8357DA] hover:bg-[#b69fe3] hover:border-[#8357DA] hover:scale-125 ">Software Development</button>
         <button ref={(ref) => (buttonRefs.current["web"] = ref)} className=" transition ease-in-out duration-300 absolute text-xs inter-100-bold px-5 py-2 border-[1.5px] rounded-s-2xl rounded-e-2xl top-[-120px] left-[-100px] hover:text-[#8357DA] hover:bg-[#b69fe3] hover:border-[#8357DA] hover:scale-125 ">Web Development</button>
         <button ref={(ref) => (buttonRefs.current["python"] = ref)} className=" transition ease-in-out duration-300 absolute text-xs inter-100-bold px-5 py-2 border-[1.5px] rounded-s-2xl rounded-e-2xl top-[-180px] left-[100px] hover:text-[#8357DA] hover:bg-[#b69fe3] hover:border-[#8357DA] hover:scale-125 ">Python</button>
         <button ref={(ref) => (buttonRefs.current["cyber"] = ref)} className=" transition ease-in-out duration-300 absolute text-xs inter-100-bold px-5 py-2 border-[1.5px] rounded-s-2xl rounded-e-2xl top-[-45px] right-[-50px] hover:text-[#8357DA] hover:bg-[#b69fe3] hover:border-[#8357DA] hover:scale-125 ">Cyber Security</button>
         <button ref={(ref) => (buttonRefs.current["ui"] = ref)} className=" transition ease-in-out duration-300 absolute text-xs inter-100-bold px-5 py-2 border-[1.5px] rounded-s-2xl rounded-e-2xl top-[-100px] right-[-130px] hover:text-[#8357DA] hover:bg-[#b69fe3] hover:border-[#8357DA] hover:scale-125 ">UI/UX Designer</button>
         <button ref={(ref) => (buttonRefs.current["data"] = ref)} className=" transition ease-in-out duration-300 absolute text-xs inter-100-bold px-6 py-2 border-[1.5px] rounded-s-2xl rounded-e-2xl bottom-[-50px] right-[-130px] hover:text-[#8357DA] hover:bg-[#b69fe3] hover:border-[#8357DA] hover:scale-125 ">Data Science</button>
         <button ref={(ref) => (buttonRefs.current["graphic"] = ref)} className=" transition ease-in-out duration-300 absolute text-xs inter-100-bold px-5 py-2 border-[1.5px] rounded-s-2xl rounded-e-2xl bottom-[-150px] right-[-90px] hover:text-[#8357DA] hover:bg-[#b69fe3] hover:border-[#8357DA] hover:scale-125 ">Graphics Designer</button>
         <button ref={(ref) => (buttonRefs.current["ai"] = ref)} className=" transition ease-in-out duration-300 absolute text-xs inter-100-bold px-5 py-2 border-[1.5px] rounded-s-2xl rounded-e-2xl bottom-[-100px] right-[60px] hover:text-[#8357DA] hover:bg-[#b69fe3] hover:border-[#8357DA] hover:scale-125 ">AI Developer</button>
         <button ref={(ref) => (buttonRefs.current["machine"] = ref)} className=" transition ease-in-out duration-300 absolute text-xs inter-100-bold px-5 py-2 border-[1.5px] rounded-s-2xl rounded-e-2xl bottom-[-120px] left-[-300px] hover:text-[#8357DA] hover:bg-[#b69fe3] hover:border-[#8357DA] hover:scale-125 ">Machine Learning</button>
         <button ref={(ref) => (buttonRefs.current["ux"] = ref)} className=" transition ease-in-out duration-300 absolute text-xs inter-100-bold px-5 py-2 border-[1.5px] rounded-s-2xl rounded-e-2xl bottom-[-60px] left-[-200px] hover:text-[#8357DA] hover:bg-[#b69fe3] hover:border-[#8357DA] hover:scale-125 "> UI/UX Designer</button>
      </section>
    </div>

  )
}

export default Hero