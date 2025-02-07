import React from "react";
import Image from "next/image";

export default function Footer() {
  return (
    <div className="bg-[#8C52FF] h-[100%] w-[100%]">
      <div className="sm:pl-16 sm:pr-16 lg:pl-16  lg:pr-16 pl-4 pr-4 ">
        <div className="flex flex-wrap pt-20 gap-8 justify-center">
          <div className="sm:h-[300px] sm:w-[200px] w-[45%] h-[300px] lg:max-h-[300px] lg:max-w-[200]">
            <div>
              <Image
                src="/images/byteUpriselogo.png"
                alt="byteUpriseLogo"
                height={100}
                width={150}
              />
            </div>
            <h2 className="pt-10 font-bold text-black">Address</h2>
            <p className="pt-2 text-white">Nagpur , Maharastra , India</p>
            <h3 className="pt-2 font-bold text-black">Contact Us</h3>
            <p className="pt-2 text-white">
              byteuprise@gmail.com
              <br />
              +917263020556
            </p>
          </div>
          <div className="sm:h-[300px] sm:w-[200px] w-[45%] h-[300px]lg:max-h-[300px] lg:max-w-[200] ">
            <h3 className=" sm:pl-20 font-bold text-black">Quick Links</h3>
            <ul className="list-none text-white sm:pl-20">
              <li className="hover:cursor-pointer">Home</li>
              <li className="hover:cursor-pointer">Internship</li>
              <li className="hover:cursor-pointer">Training</li>
              <li className="hover:cursor-pointer">Resources</li>
              <li className="hover:cursor-pointer">Our Blog</li>
              <li className="hover:cursor-pointer">Pricing</li>
            </ul>
          </div>

          <div className="sm:h-[500px] sm:w-[200px] w-[45%] h-[500px] lg:max-h-[300px] lg:max-w-[200]">
            <h3 className="font-bold text-black ">Internship We Provide</h3>
            <ul className="list-none text-white ">
              <li className="hover:cursor-pointer">Web Development</li>
              <li className="hover:cursor-pointer">Software Development</li>
              <li className="hover:cursor-pointer">Android Development</li>
              <li className="hover:cursor-pointer">Machine Learning</li>
              <li className="hover:cursor-pointer">Data Science</li>
              <li className="hover:cursor-pointer">Cyber Security</li>
              <li className="hover:cursor-pointer">Java Programming</li>
              <li className="hover:cursor-pointer">Python Programming</li>
              <li className="hover:cursor-pointer">UX/UI Designing</li>
              <li className="hover:cursor-pointer">Artificial Intelligence</li>
            </ul>
          </div>

          <div className="sm:h-[500px] sm:w-[200px] w-[45%] h-[500px] ">
            <h3 className="font-bold text-black">Services We Offer</h3>
            <ul className="list-none text-white ">
              <li className="hover:cursor-pointer">UX/UI Designing</li>
              <li className="hover:cursor-pointer">Web App Development</li>
              <li className="hover:cursor-pointer">Mobile App Development</li>
              <li className="hover:cursor-pointer">E - Commerce Solution</li>
              <li className="hover:cursor-pointer">
                Custom Software Development
              </li>
              <li className="hover:cursor-pointer">Cyber Security</li>
              <li className="hover:cursor-pointer">DevOps Service</li>
              <li className="hover:cursor-pointer">Cloud Solution & Hiring</li>
              <li className="hover:cursor-pointer">
                API Development & Integration
              </li>
              <li className="hover:cursor-pointer">CyberSecurity</li>
              <li className="hover:cursor-pointer">
                Data Analytics and Power Bi
              </li>
              <li className="hover:cursor-pointer">
                MachineLearning & AI Solution
              </li>
              <li className="hover:cursor-pointer">Blockchain Development</li>
              <li className="hover:cursor-pointer">IT Support & Maintenance</li>
              <li className="hover:cursor-pointer">Consulting</li>
            </ul>
          </div>

          <div className="sm:h-[400px] sm:w-[200px] w-[45%] h-[300px] mt-4 sm:mt-0 ">
            <h3 className="font-bold text-black ">Company</h3>
            <ul className="list-none text-white ">
              <li className="hover:cursor-pointer">About ByteUprise</li>
              <li className="hover:cursor-pointer">Departments</li>
              <li className="hover:cursor-pointer">Meet Our Team</li>
              <li className="hover:cursor-pointer">Careera</li>
              <li className="hover:cursor-pointer">FAQs</li>
              <li className="hover:cursor-pointer">Contact Us</li>
            </ul>

            <h3 className="font-bold text-black ">Legal</h3>
            <ul className="list-none text-white ">
              <li className="hover:cursor-pointer">Privacy Policy</li>
              <li className="hover:cursor-pointer">Term & Condition</li>
              <li className="hover:cursor-pointer">Refund</li>
              <li className="hover:cursor-pointer">Cancelation Policy</li>
              <li className="hover:cursor-pointer">Support</li>
            </ul>
          </div>
        </div>
      </div>
      <div>
        <div className="sm:pl-16 sm:pr-16 lg:pl-16  lg:pr-16 pl-4 pr-4  flex flex-wrap mt-16">
          <div className="sm:h-[200px] sm:w-[50%] lg:h-[150px]">
            <h4 className="text-[1.5rem] font-bold text-black">
              Join our newletter to stay up to date
            </h4>
            <p className="text-black">
              Get all the latest news , blog posts and updates from ByteUprise ,
              delievered directly to your inbox. <br />
              We&apos;ll rarely send more than one email a month
            </p>
          </div>
          <div className="h-[150px] sm:w-[45%] md:pl-10 md:pr-10">
            <div className="relative mt-4 sm:ml-10">
              <input
                type="text"
                className="border p-2 pr-16 py-3 w-full rounded-[25px] pl-4"
                placeholder="EMAIL ADDRESS"
              />
              <button className="absolute right-1 top-1 bottom-1 px-4 py-2 bg-black text-white rounded-[20px]">
                Submit
              </button>
            </div>
            <div className="flex">
              <input type="checkbox" className="sm:mt-1 hover:cursor-pointer block sm:ml-10" />
              <p className="pl-2 mt-2 text-black ">
                I agree to receive marketing email from ByteUprise
              </p>
            </div>
          </div>
          <hr className="border-t-2 border-white w-full pb-2 " />
        </div>
        <div>
          <div className="pl-16 pr-16">
            <div className="flex flex-wrap justify-between pb-4">
              <div className="flex">
                <div className="flex flex-wrap">
                  <p className="pt-2 text-white pr-4">
                    &copy;ByteUprise2025. All rights reserved
                  </p>
                  <div className="pt-2 text-white pl-4">
                    <ul className="flex gap-4">
                      <li className="list-disc hover:cursor-pointer">Cookies Policy</li>
                      <li className="list-disc hover:cursor-pointer">Sitemap</li>
                      <li className="list-disc hover:cursor-pointer">Help</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-4 ml-16">
                <div>
                  <Image
                    src="images/insta.png"
                    alt="instagramIcon"
                    height={30}
                    width={30}
                    className="hover:cursor-pointer"
                  />
                </div>
                <div>
                  <Image
                    src="images/linked.png"
                    alt="LinkedinIcon"
                    height={30}
                    width={30}
                    className="hover:cursor-pointer"
                  />
                </div>
                <div>
                  <Image
                    src="images/facebook.png"
                    alt="FacebookIcon"
                    height={30}
                    width={30}
                    className="hover:cursor-pointer"
                  />
                </div>
                <div>
                  <Image
                    src="images/twitter.png"
                    alt="X Icon"
                    height={30}
                    width={30}
                    className="hover:cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
