const header = () => {
  return (
    <header className=" flex py-3 justify-around border-b-[1px] border-[#8C52FF]">
      <div className=" content-center"><h2 className=" tracking-[-1.3px] text-2xl text-[#9161f1] bricolage-grotesque text-3xl">ByteUprise</h2></div>
      <nav className=" content-center">
        <ul className="flex text-sm font-light items-center montserrat-400  ">
          <li className="px-2  tracking-[-0.23px]"><span className="hover:text-[#8C52FF]">Program We Offer</span> <i className="bi bi-chevron-down"></i> </li>
          <li className="px-2  tracking-[-0.23px]"><span className="hover:text-[#8C52FF]">Services We Provide</span> <i className="bi bi-chevron-down"></i> </li>
          <li className="px-2  tracking-[-0.23px]"><span className="hover:text-[#8C52FF]">Our Insights</span> <i className="bi bi-chevron-down"></i> </li>
          <li className="px-2  tracking-[-0.23px]"><span className="hover:text-[#8C52FF]">Who We Are</span> <i className="bi bi-chevron-down"></i> </li>
          <li className="px-2  tracking-[-0.23px]"><span className="hover:text-[#8C52FF]">Careers</span> <i className="bi bi-chevron-down"></i> </li>

        </ul>
      </nav>
      <div>
        <button className="dm-sans  px-5 py-2 me-3 rounded-s-full  rounded-e-full  text-[#8C52FF] border-[1px] border-white hover:bg-[#8C52FF] hover:text-white hover:border-[#8C52FF]">Lets Connect</button>
        <button className="dm-sans px-5 py-2 rounded-s-full rounded-e-full bg-[#8C52FF] border-[1px] border-[#8C52FF] hover:bg-transparent hover:border-white ">LogIn</button>
      </div>
    </header>
  )
}

export default header