import React from 'react';
import { ArrowRight } from 'lucide-react';
const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 p-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8">
        {/* Quick Links */}
        <div>
          <h3 className="text-purple-500 font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {['Home', 'Internships', 'Training', 'Resources', 'Our Blog', 'Pricing'].map((item) => (
              <li key={item}>
                <a href="/" className="hover:text-white">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="md:col-span-2">
          <h3 className="text-purple-500 font-semibold mb-4">Services We Provide</h3>
          <ul className="space-y-2 grid grid-cols-1 md:grid-cols-2 gap-2">
            {[
              'UI/UX Designing',
              'Web App Development',
              'Mobile App Development',
              'E-Commerce Solutions',
              'Custom Software Development',
              'Digital Marketing & SEO',
              'DevOps Services',
              'Cloud Solutions & Hosting',
              'API Development & Integration',
              'Cybersecurity',
              'Data Analytics & Power BI',
              'Machine Learning & AI Solution',
              'Blockchain Development',
              'IT Support & Maintenance',
              'Consulting'
            ].map((service) => (
              <li key={service}>
                <a href="/" className="hover:text-white">{service}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company & Legal */}
        <div>
          <div className="mb-8">
            <h3 className="text-purple-500 font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {['About ByteUprise', 'Departments', 'Meet Our Team', 'Careers', 'FAQs', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href="/" className="hover:text-white">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-purple-500 font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              {['Privacy Policy', 'Terms & Condition', 'Refund', 'Cancellation Policy', 'Support'].map((item) => (
                <li key={item}>
                  <a href="/" className="hover:text-white">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Address & Social */}
        <div>
          <h3 className="text-purple-500 font-semibold mb-4">Address</h3>
          <p className="mb-4">Nagpur, Maharashtra, India</p>
          <p className="mb-2">Contact Us</p>
          <a href="mailto:byteuprise@gmail.com" className="block mb-2">byteuprise@gmail.com</a>
          <p>+91 7263020556</p>
          
          <div className="mt-8 space-y-2">
            {['Twitter', 'Facebook', 'Instagram', 'LinkedIn'].map((social) => (
              <a href="/" key={social} className="block hover:text-white">{social}</a>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="mt-16">
        <div className="max-w-xl">
          <h2 className="text-2xl font-bold mb-4">ByteUprise Newsletter</h2>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Email"
              className="flex-1 bg-transparent border-b border-gray-600 focus:border-purple-500 outline-none pb-2"
            />
            <button className="text-white">
              <ArrowRight />
            </button>
          </div>
        </div>

        {/* Logo */}
        <div className="mt-16">
          <h1 className="text-purple-500 text-6xl font-bold">ByteUprise</h1>
        </div>
      </div>
    </footer>
  );
};

export default Footer;