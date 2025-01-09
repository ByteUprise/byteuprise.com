import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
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
        <div className="lg:col-span-2">
          <h3 className="text-purple-500 font-semibold mb-4">Services We Provide</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[
              'UI/UX Designing',
              'Web App Development',
              'Mobile App Development',
              'E-Commerce Solutions',
              'Custom Software Development',
              'Digital Marketing & SEO',
              'DevOps Services',
              'Cloud Solutions & Hosting',
              'API Development & Interation',
              'Cybersecurity',
              'Data Analytics & Power BI',
              'Machine Learning & AI Solution',
              'Blockchain Development',
              'IT Support & Maintanance',
              'Consulting'
            ].map((service) => (
              <li key={service}>
                <Link href="#" className="hover:text-purple-500 transition-colors">
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-purple-500 font-semibold mb-4">Company</h3>
          <ul className="space-y-2">
            {['About ByteUprise', 'Departments', 'Meet Our Team', 'Careers', 'FAQs', 'Contact Us'].map((item) => (
              <li key={item}>
                <Link href="#" className="hover:text-purple-500 transition-colors">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Legal */}
        <div>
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
      </div>

      {/* Address and Contact */}
      <div className="mt-12 text-right">
        <h3 className="text-purple-500 font-semibold mb-2">Address</h3>
        <p>Nagpur, Maharashtra, India</p>
        <Link href="#" className="text-purple-500 hover:underline">
          Contact Us
        </Link>
        <p className="mt-2">byteuprise@gmail.com</p>
        <p>+917263020556</p>
      </div>

      {/* Social Media Links */}
      <div className="mt-8 text-right space-y-2">
        {['Twitter', 'Facebook', 'Instagram', 'LinkedIn'].map((social) => (
          <p key={social}>
            <Link href="#" className="hover:text-purple-500 transition-colors">
              {social}
            </Link>
          </p>
        ))}
      </div>

      {/* Newsletter */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-4">ByteUprise Newsletter</h2>
        <form className="flex">
          <input
            type="email"
            placeholder="Email"
            className="flex-grow bg-transparent border-b border-purple-500 focus:outline-none focus:border-purple-300 mr-4 pb-2"
          />
          <button type="submit" className="text-purple-500">
            →
          </button>
        </form>
      </div>

      {/* Logo */}
      <div className="mt-12">
        <h1 className="text-purple-500 text-6xl sm:text-8xl font-bold">ByteUprise</h1>
      </div>
    </footer>
  )
}

export default Footer

