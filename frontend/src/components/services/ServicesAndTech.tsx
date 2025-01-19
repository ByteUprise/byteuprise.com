'use client'

import { useState, MouseEvent } from 'react'
import { Search, ArrowRight, LayoutGrid, Users, Bell, Compass } from 'lucide-react'
import Link from 'next/link'
import React, { ButtonHTMLAttributes, InputHTMLAttributes } from 'react'

// UI Components
const Button: React.FC<ButtonHTMLAttributes<HTMLButtonElement>> = ({ className, ...props }) => (
  <button
    className={`inline-flex items-center justify-center rounded-3xl text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${className}`}
    {...props}
  />
)

const Input: React.FC<InputHTMLAttributes<HTMLInputElement>> = ({ className, ...props }) => (
  <input
    className={`flex h-[50px] w-full rounded-3lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
)

// Hero Section
function HeroSection() {
  const [showSearch, setShowSearch] = useState(false)

  return (
    <section className="max-w-7xl mx-auto text-center mb-16">
      <h1 className="text-4xl md:text-5xl font-bold mb-6">Services and Technologies</h1>
      <div className="relative max-w-3xl mx-auto">
        {showSearch ? (
          <div className="relative ">
            <Input
              type="text"
              placeholder="Search services..."
              className="w-full pr-10 py-2 text-xl text-white bg-gray-800 rounded-3xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        ) : (
          <p className="text-lg text-gray-300 mr-12  pr-6">
            From Next Generation to cutting edge hybrid cloud solutions to the deep expertise of ByteUprise,
            ByteUprise has what it takes to help you reinvent how your business works in all services.
          </p>
        )}
        <Button
          onClick={() => setShowSearch(!showSearch)}
          className={`absolute -right-2 top-1/3 transform -translate-y-1/2 mt-2 ${
            showSearch
              ? 'bg-transparent hover:bg-transparent text-gray-400 hover:text-white'
              : 'bg-purple-500 hover:bg-purple-600 text-white'
          } rounded-full p-2 transition-colors duration-200`}
        >
          <Search className="w-12 h-8 " />
        </Button>
      </div>
    </section>
  )
}

// Services Grid
const services = [
  { 
    title: 'UX/UI Design', 
    href: '/services/ux-ui',
    description: 'Create intuitive and visually appealing user interfaces for web and mobile applications.'
  },
  { 
    title: 'Software', 
    href: '/services/software',
    description: 'Develop custom software solutions tailored to your business needs and requirements.'
  },
  { 
    title: 'Web/App Development', 
    href: '/services/web-app',
    description: 'Build responsive websites and powerful mobile applications for various platforms.'
  },
  { 
    title: 'AI/ML', 
    href: '/services/ai-ml',
    description: 'Implement artificial intelligence and machine learning solutions to optimize your business processes.'
  },
  { 
    title: 'Cyber Security', 
    href: '/services/security',
    description: 'Protect your digital assets with advanced cybersecurity measures and threat detection systems.'
  },
  { 
    title: 'Data Science', 
    href: '/services/data-science',
    description: 'Analyze and interpret complex data to derive valuable insights for informed decision-making.'
  },
  { 
    title: 'Cloud Services & Hosting', 
    href: '/services/cloud',
    description: 'Leverage cloud technologies for scalable, secure, and efficient hosting solutions.'
  },
  { 
    title: 'Blockchain Development', 
    href: '/services/blockchain',
    description: 'Develop decentralized applications and implement blockchain solutions for various industries.'
  },
]

function ServicesGrid() {
  return (
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8"> {/* Adjusted grid columns and gap */}
      {services.map((service) => (
        <Link
          key={service.title}
          href={service.href}
<<<<<<< HEAD
          className="group flex flex-col  p-6 bg-[#111] rounded-xl transition-all duration-300 ease-in-out hover:bg-[#8c52FF]"
          style={{ width: '340px', height: '250px' }} // Increased width and height
=======
          className="group flex flex-col p-6 bg-[#111] rounded-xl transition-all duration-300 ease-in-out hover:bg-[#8c52FF]"
          style={{ width: '300px', height: '220px' }} // Increased width and height
>>>>>>> 9e5e20115b928523265c36d95255d4706f69b403
        >
          <div className="flex-grow flex flex-col">
            <h3 className="text-lg font-medium text-purple-500 mb-4 group-hover:opacity-0 group-hover:h-0 group-hover:mb-0 transition-all duration-300 ease-in-out group-hover:text-white">
              {service.title}
            </h3>
            <p className="text-sm text-gray-400 opacity-0 h-0 group-hover:opacity-100 group-hover:h-auto group-hover:flex-grow transition-all duration-300 ease-in-out group-hover:text-white">
              {service.description}
            </p>
          </div>
          <div className="flex justify-between items-center mt-4">
            <LayoutGrid className="w-8 h-8 text-purple-500 group-hover:text-white transition-colors duration-300 ease-in-out" />
            <ArrowRight className="text-purple-500 group-hover:text-white transition-colors duration-300 ease-in-out" />
          </div>
        </Link>
      ))}
    </div>
  )
}

// Stats Section
function StatsSection() {
  return (
    <div className="grid grid-cols-3 gap-4 mt-8">
      <div className="text-left">
        <div className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-800 via-red-600 to-red-800">1.0m</div>
        <div className="text-sm text-gray-400">Total sales</div>
      </div>
      <div className="text-left">
        <div className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-800 via-red-600 to-red-800">7m+</div>
        <div className="text-sm text-gray-400">Total revenue</div>
      </div>
      <div className="text-left">
        <div className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-800 via-red-600 to-red-800">2100+</div>
        <div className="text-sm text-gray-400">Happy Customer</div>
      </div>
    </div>
  )
}

// Features
const features = [
  {
    icon: Users,
    title: "Multiple user support",
    description:
      "Streamline and manage your department's service delivery end-to-end, and enable digital transformation in a matter of days, not years."
  },
  {
    icon: Bell,
    title: "Push notification",
    description:
      "Streamline and manage your department's service delivery end-to-end, and enable digital transformation in a matter of days, not years."
  },
  {
    icon: Compass,
    title: "Track from everywhere",
    description:
      "Streamline and manage your department's service delivery end-to-end, and enable digital transformation in a matter of days, not years."
  }
]

function Features() {
  return (
    <div className="space-y-8">
      {features.map((feature) => (
        <div key={feature.title} className="flex gap-4 text-left">
          <feature.icon className="w-6 h-6 text-purple-500 flex-shrink-0" />
          <div>
            <h4 className="font-semibold mb-2">{feature.title}</h4>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

// Main Page Component
export default function Page() {
  const [glowStyle, setGlowStyle] = useState({});

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;
    setGlowStyle({
      background: `radial-gradient(circle at ${x}px ${y}px, rgba(140, 82, 255, 0.7), transparent 60%)`,
      transition: 'background 0.1s ease-out',
      transform: 'scale(1.02)',
    });
  };

  return (
    <main className="min-h-screen bg-black text-white px-4 py-12 md:px-6 lg:px-8">
      <HeroSection />

      <ServicesGrid />

      <section className="max-w-7xl mx-auto my-24 text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 ">
          Where Technology Meets Business Excellence
        </h2>
        
        <div
          className="bg-black rounded-3xl p-8 md:p-12"
          style={{
            ...glowStyle,
            border: '1px solid #8c52FF',
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setGlowStyle({ transform: 'scale(1)' })}
        >
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-bold text-left">
                Stay connected with<br />
                Our cloud software
              </h3>
              <p className="text-gray-400 text-left">
                Streamline and manage your department's service delivery end-to-end, and
                enable digital transformation in a matter of days, not years.
              </p>
              <StatsSection />
            </div>
            <Features />
          </div>
        </div>
      </section>
    </main>
  )
}