"use client"

import React, { useEffect, useRef } from "react"
import Image from "next/image"

const news = [
  {
    image: "/images/news.png",
    date: "26 December, 2024",
    description:
      "At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in [core areas/services, e.g., [UX/UI design, software development]. ",
  },
  {
    image: "/images/news.png",
    date: "22 January, 2025",
    description:
      "At ByteUprise, we create smart solutions in [core services, e.g., UX/UI design, software development] to help businesses grow. Our team focuses on great user experiences, powerful software, and seamless digital processes. ",
  },
  {
    image: "/images/news.png",
    date: "12 March, 2024",
    description:
      "At ByteUprise, we craft modern, high-performance websites and web applications tailored to your needs. Our expert team focuses on seamless user experiences, responsive design, and cutting-edge technology. ",
  },
]

const ByteupriseNews = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current
    if (!scrollContainer) return

    let animationFrameId: number

    const scroll = () => {
      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
        scrollContainer.scrollLeft = 0
      } else {
        scrollContainer.scrollLeft += 1
      }
      animationFrameId = requestAnimationFrame(scroll)
    }

    animationFrameId = requestAnimationFrame(scroll)

    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <section className="px-[20px] md:px-[105px] py-20 bg-black">
      <h1 className="text-white text-center lg:text-[60px] md:text-[50px] text-[32px] font-bold mb-16">ByteUprise News</h1>
      <div className="relative overflow-hidden">
        <div className="flex gap-6 overflow-x-hidden" ref={scrollContainerRef}>
          {[...news, ...news].map((item, index) => (
            <div
              key={index}
              className="flex flex-shrink-0 w-[1350px] h-[300px] gap-6 border-2 border-[#8C52FF] p-8 rounded-xl bg-black"
            >
              <Image
                src={item.image || "/placeholder.svg"}
                alt={item.date} // Replace item.title with item.date or item.description as required
                width={425}
                height={178}
                className="object-cover rounded-lg"
              />
              <div className="flex flex-col justify-between">
                <div>
                  <p className="text-white text-right text-[20px] font-bold mb-4">{item.date}</p>
                  <p className="text-white text-[26px] font-bold">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ByteupriseNews
