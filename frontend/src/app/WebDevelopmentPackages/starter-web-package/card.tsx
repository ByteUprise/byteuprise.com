"use client";
import Link from "next/link"; 
interface Plan {
  title: string;
  description: string;
  duration: string;
  features: string[];
  price: string;
  icon: string;
}

const InternshipDurationsAndPlans: React.FC = () => {
  const plans: Plan[] = [
    {
      title: "Starter Web Package",
      description:
        "Ideal for small businesses with custom homepages, SEO, and mobile design.",
      duration: "1 month",
      features: [
        "Custom homepages",
        "SEO",
        "Mobile design",
      ],
      price: "₹37,000",
      icon: "🌐",
    },
    {
      title: "Business Web Package",
      description:
        "Comprehensive site for growing business: multi-pages, SEO, analytics, and lead forms.",
      duration: "6 months",
      features: [
        "Multi-pages",
        "SEO",
        "Analytics",
        "Lead forms",
      ],
      price: "₹1,10,000",
      icon: "💼",
    },
    {
      title: "Enterprise Web Package",
      description:
        "Scalable solution for large organizations: custom design, APIs, e-commerce, SEO, security.",
      duration: "3 months",
      features: [
        "Custom design",
        "APIs",
        "E-commerce",
        "SEO",
        "Security",
      ],
      price: "₹2,20,000",
      icon: "🏢",
    },
  ];

  return (
    <main className="bg-black text-white min-h-screen overflow-hidden">
      <section>
        <div className="text-center mt-[50px]">
          <h1 className="text-white lg:text-[60px] md:text-[50px] text-[32px] font-bold">
            Services We Provide
          </h1>
          <h2 className="text-[24px] text-purple-500 mb-8">
            WEBSITE DEVELOPMENT PACKAGE
          </h2>
        </div>
        <div className="max-w-6xl mx-auto space-y-8 mt-[80px]">
          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl p-6 bg-gray-900/30 border shadow-lg transition-transform ${
                  index === 1
                    ? "border-gray-700 shadow-lg transform scale-105 bg-gradient-to-r from-[#000000] via-[#000000] to-[#8C52FF] rounded-b-2xl"
                    : "border-gray-800 scale-95"
                }`}
                style={{
                  background:
                    index === 1
                      ? "linear-gradient(155.35deg, transparent 19.47%, transparent 68.78%, #8C52FF 98.36%)"
                      : "",
                }}
              >
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-3xl">{plan.icon}</span>
                    <h3 className="text-[24px] md:text-xl font-bold text-white">
                      {plan.title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-[16px] md:text-sm">
                    {plan.description}
                  </p>
                  <div className="py-4">
                    <span className="text-[48px] md:text-4xl font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="text-white-400 text-[20px] ml-2">
                      / {plan.duration}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-white text-[24px] font-medium">
                      What&apos;s included
                    </p>
                    <ul className="space-y-2">
                      {plan.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-center text-[20px] text-white-400"
                        >
                          <span className="mr-2">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href="/letsConnect">
                  <button
                    className={`w-full py-3 rounded-full font-medium ${
                      index === 1
                        ? "bg-purple-600 text-white"
                        : "border border-solid border-purple-600 text-[18px] text-purple-400 flex flex-row justify-center items-center px-6 py-4 gap-2 isolate w-[300px] h-[40px] rounded-[40px] flex-none order-1 self-stretch flex-grow-0"
                    }`}
                  >
                   Read More
                  </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default InternshipDurationsAndPlans;