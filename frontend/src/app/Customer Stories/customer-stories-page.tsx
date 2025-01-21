"use client"
import Link from "next/link"
import { ArrowLeft, Play } from "lucide-react"
import VideoPlayerButton from "./video-player-button"

export default function CustomerStory() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Back Navigation */}
      <div className="p-4 md:p-6">
        <Link
          href="/customer-stories"
          className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Customer Stories
        </Link>
      </div>

      {/* Company Info */}
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-12">
        <div className="bg-black rounded-xl p-6 md:p-8 space-y-4 border border-purple-600">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-semibold">Company name:</span>
              <span className="text-gray-400">Nietzsche</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">Industry:</span>
              <span className="text-gray-400">Design</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">Size:</span>
              <span className="text-gray-400">11-50</span>
            </div>
          </div>
          <p className="text-gray-400 leading-relaxed">
            Founded in 2017, Nietzsche is a creative agency specializing in website design, branding and marketing
            solutions for businesses and personal brands seeking to elevate their online presence. We spoke with their
            co-founders, Bobby Barrett and Jillian McTigue, about why they chose Bonsai's all-in-one platform to manage
            clients and projects from onboarding all the way through to billing.
          </p>
        </div>

        {/* Video Section */}
        <div className="my-12 relative aspect-video bg-[#2E1B8C] rounded-xl overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src="https://www.youtube.com/watch?v=OnSUWIyQqIc&t=3943s"
              alt="Nietzsche Logo"
              className="w-48 md:w-64"
            />
          </div>
          {/* <VideoPlayerButton /> */}
        
        <div className="my-12 relative aspect-video bg-[#2E1B8C] rounded-xl overflow-hidden">
          <VideoPlayerButton />
        </div>

        </div>

        {/* Content Sections */}
        <div className="space-y-16">
          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">From Asana and Harvest to Nietzsche</h2>
            <p className="text-gray-400 leading-relaxed">
              Before adopting Nietzsche, Mason's team was overwhelmed by the number of tools they used to manage their
              operations. They relied on Asana for project management, Harvest for time tracking, Stripe for recurring
              client billing, and other tools like Adobe Sign and Calendly.
            </p>
            <p className="text-gray-400 leading-relaxed mt-4">
              This patchwork of solutions made their workflow complex and time-consuming. The team found themselves
              spending valuable time managing these tools and extending themselves to still give their clients and work
              the time they deserve.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Managing clients and projects in one place</h2>
            <p className="text-gray-400 leading-relaxed">
              Mason's team looked for a more streamlined approach and chose Nietzsche for its ability to consolidate
              multiple functions under one roof. Nietzsche allowed them to manage client onboarding, create proposals,
              track projects, and handle billing seamlessly.
            </p>
            <p className="text-gray-400 leading-relaxed mt-4">
              This transition not only simplified their operations but also enabled them to convert leads into working
              clients more quickly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Enhanced project management and efficiency</h2>
            <p className="text-gray-400 leading-relaxed">
              With Nietzsche, Mason's team can templatize tasks, making project setup faster and more consistent. They
              track project progress against budgets for managing both fixed-price and time-and-materials projects. For
              ongoing clients, Nietzsche facilitates tracking retained hours and automates the billing process.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Improved client and team coordination</h2>
            <p className="text-gray-400 leading-relaxed">
              Nietzsche's integrated features allows Mason's team to manage client interactions and internal operations
              more effectively. With the CRM capabilities they can easily track client details, project status, and
              financial information.
            </p>
            <p className="text-gray-400 leading-relaxed mt-4">
              Team members are quickly onboarded and get access to all necessary tools without juggling multiple logins,
              making collaboration seamless and efficient.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}

