import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-black text-white py-4 px-2 sm:px-2 lg:px-2 mt-8">
      <div className="relative max-w-8xl mx-2 lg:mx-12 grid grid-cols-2 md:grid-cols-5 lg:grid-cols-5 gap-2">
        {/* Quick Links */}
        <div>
          <h3 className="text-purple-500 font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {['Home', 'Internships', 'Training', 'Resources', 'Our Blog', 'Pricing'].map((item) => (
              <li key={item}>
                <Link href="#" className="hover:text-purple-500 transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services We Provide */}
        <div className="lg:col-span-1 mr-4">
  <h3 className="text-purple-500 font-semibold mb-4">Services We Provide</h3>
  <ul className="grid grid-cols-1 sm:grid-cols-1 gap-3">
    {[
      { name: 'UI/UX Designing', href: '/uiux' },
      { name: 'Web App Development', href: '#' },
      { name: 'Mobile App Development', href: '#' },
      { name: 'E-Commerce Solutions', href: '#' },
      { name: 'Custom Software Development', href: '#' },
      { name: 'Digital Marketing & SEO', href: '#' },
      { name: 'DevOps Services', href: '#' },
      { name: 'Cloud Solutions & Hosting', href: '#' },
      { name: 'API Development & Integration', href: '#' },
      { name: 'Cybersecurity', href: '#' },
      { name: 'Data Analytics & Power BI', href: '#' },
      { name: 'Machine Learning & AI Solution', href: '#' },
      { name: 'Blockchain Development', href: '#' },
      { name: 'IT Support & Maintenance', href: '#' },
      { name: 'Consulting', href: '#' }
    ].map(({ name, href }) => (
      <li key={name}>
        <Link href={href} className="hover:text-purple-500 transition-colors">
          {name}
        </Link>
      </li>
    ))}
  </ul>
</div>


<div className='relative top-[-550px] md:top-[0px]'>
  <h3 className="text-purple-500 font-semibold mb-4">Company</h3>
  <ul className="space-y-2">
    {[
      { label: 'About ByteUprise', href: '/aboutByteUprise' },
      { label: 'Departments', href: '#' },
      { label: 'Meet Our Team', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'FAQs', href: '#' },
      { label: 'Contact Us', href: '#' },
    ].map((item) => (
      <li key={item.label}>
        <Link href={item.href} className="hover:text-purple-500 transition-colors">
          {item.label}
        </Link>
      </li>
    ))}
  </ul>
</div>


        {/* Legal */}
        <div className='relative left-[-170px] md:left-[0px] top-[-270px] md:top-[0px]'>
          <h3 className="text-purple-500 font-semibold mb-4">Legal</h3>
          <ul className="space-y-2">
            {['Privacy policy', 'Terms & Condition', 'Refund', 'Cancelation Policy', 'Support'].map((item) => (
              <li key={item}>
                <Link href="/Internship" className="hover:text-purple-500 transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        
      {/* Address and Contact */}
      <div className="md:text-right relative top-[-250px] md:top-[0px]">
        <h3 className="text-purple-500 font-semibold mb-2">Address</h3>
        <p>Nagpur, Maharashtra, India</p>
        <Link href="#" className="text-purple-500 hover:underline">
          Contact Us
        </Link>
        <p className="mt-2">byteuprise@gmail.com</p>
        <p>+917263020556</p>


          {/* Social Media Links */}
      <div className="mt-8 md:text-right space-y-2">
        {['Twitter', 'Facebook', 'Instagram', 'LinkedIn'].map((social) => (
          <p key={social}>
            <Link href="#" className="hover:text-purple-500 transition-colors">
              {social}
            </Link>
          </p>
        ))}
      </div>

      </div>
      </div>


      {/* Newsletter */}
      <div className="mt-[-150px] md:mt-8">
        
        <form className="flex flex-col md:flex-row  mt-12 mb-0">
        <h2 className="text-3xl font-bold mb-4 pl-4 md:pl-8">ByteUprise Newsletter</h2>
        <div className='flex'>
          <input
            type="email"
            placeholder="Email"
            className="w-full md:w-[400px] ml-12 bg-transparent border-b border-purple-500 focus:outline-none focus:border-purple-300 mr-4 pb-2"
          />
          <button type="submit" className="text-purple-500">
            →
          </button>
          </div>
        </form>
      </div>

      {/* Logo */}
      <div className="container mx-auto mt-10 ml-2 mb-0 w-full overflow-hidden">
  <h1 className="text-[#8B5CF6] text-[10vw] md:text-[15vw] lg:text-[6vw] font-bold leading-none max-w-full">
    ByteUprise
  </h1>
</div>

    </footer>
  )
}

export default Footer

