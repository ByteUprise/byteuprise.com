import { ArrowRight, Bell, Users, Activity } from 'lucide-react'


export default function ServicesPage() {
  const services = [
    { title: "UX/UI Design", href: "#" },
    { title: "Software", href: "#" },
    { title: "Web/App Development", href: "#" },
    { title: "AI/ML", href: "#" },
    { title: "Cyber Security", href: "#" },
    { title: "Data Science", href: "#" },
    { title: "Cloud Services & Hosting", href: "#" },
    { title: "Blockchain Development", href: "#" },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
          Services and Technologies
        </h1>
        <p className="text-lg text-gray-400 text-center max-w-4xl mx-auto">
          From Next Generation to cutting edge hybrid cloud solutions to the deep expertise of ByteUprise,
          ByteUprise has what it takes to help you reinvent how your business works in all services.
        </p>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div key={service.title} className="group bg-zinc-900 border-zinc-800 p-6 hover:border-purple-500 transition-all">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-semibold text-purple-400">{service.title}</h3>
                <ArrowRight className="h-5 w-5 text-purple-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Business Excellence Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Where Technology Meets Business Excellence
        </h2>

        <div className="bg-black rounded-3xl p-8 md:p-12 border-[1.5px] border-[#8C52FF] m-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                Stay connected with<br />
                Our cloud software
              </h3>
              <p className="text-gray-400 mb-8">
                Streamline and manage your department's service delivery end-to-end, and
                enable digital transformation in a matter of days, not years.
              </p>
              
              {/* Stats */}
              <div className="flex flex-wrap gap-8">
                <div>
                  <div className="text-2xl font-bold text-blue-400">1.0m</div>
                  <div className="text-sm text-gray-400">Total sales</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-400">7m+</div>
                  <div className="text-sm text-gray-400">Total revenue</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-pink-400">2100+</div>
                  <div className="text-sm text-gray-400">Happy Customer</div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-8">
              <div className="flex gap-4">
                <Users className="h-6 w-6 text-purple-400 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-2">Multiple user support</h4>
                  <p className="text-gray-400">
                    Streamline and manage your department's service delivery end-to-end,
                    and enable digital transformation in a matter of days, not years.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Bell className="h-6 w-6 text-purple-400 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-2">Push notification</h4>
                  <p className="text-gray-400">
                    Streamline and manage your department's service delivery end-to-end,
                    and enable digital transformation in a matter of days, not years.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Activity className="h-6 w-6 text-purple-400 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold mb-2">Track from everywhere</h4>
                  <p className="text-gray-400">
                    Streamline and manage your department's service delivery end-to-end,
                    and enable digital transformation in a matter of days, not years.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

