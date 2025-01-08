"use client"
import Image from 'next/image'
import React from 'react'
import Footer from '@/components/footer'
import MarqueeScroll from '@/components/morquee'
import { useRef } from 'react';
import Link from 'next/link'



 const ExperienceBenifits=[
    {
        logo:'/images/experience.png',
        title:"Real -  Time Update",
        description: "With framer template,you can easily get more user data from your website and app."
    },
    {
        logo:'/images/experience.png',
        title:"Real -  Time Update",
        description: "With framer template,you can easily get more user data from your website and app."
    },
    {
        logo:'/images/experience.png',
        title:"Real -  Time Update",
        description: "With framer template,you can easily get more user data from your website and app."
    }
 ]
 const frequentfaqs=[
    {
        question:'What is ByteUprise?',
        ans:'This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.'
    },
    {
        question:'What is the duration of Internship?',
        ans:'This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.'
    },
    {
        question:'What is the criteria for selection?',
        ans:'This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.'
    },
    {
        question:'When does the internships starts?',
        ans:'This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.'
    },
    {
        question:'Is the internship Offline or Online?',
        ans:'This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.'
    },
    {
        question:'Is there any fees for the internship?',
        ans:'This is just a dummy text that has been inserted as a placeholder for future content. While it may seem insignificant at first glance, the use of dummy text is a common practice in the design and publishing industry, as it allows designers and developers to visualize the layout and overall aesthetic of a project without being distracted by the actual content.'
    }
 ]
 const news=[
    {
        image:'/images/news.png',
        date:'26th December, 2024',
        description:'At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in [core areas/services, e.g., [UX/UI design, software development]. '
    },
    {
        image:'/images/news.png',
        date:'26th December, 2024',
        description:'At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in [core areas/services, e.g., [UX/UI design, software development]. '
    },
    {
        image:'/images/news.png',
        date:'26th December, 2024',
        description:'At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in [core areas/services, e.g., [UX/UI design, software development]. '
    }

 ]
 const specificfaqs=[
    {
        faq:'Send us your inquiries',
        ans:<div className='text-white'>
            <p className='text-white text-xl pb-8'>Thank you for your interest in Accenture's services. Please provide the following information about your business needs to help us serve you better. This information will enable us to route your request to the appropriate person. You should receive a response within one to two business days.</p>
            <div className='flex flex-col gap-4'>
        <div>
            <label className='text-white text-2xl' htmlFor='fname'> First name</label>
            <input type='text' name='fname' className='bg-black border-white border-2 w-full p-2'></input>
        </div>
        <div>
            <label className='text-white text-2xl' htmlFor='lname'> Last name</label>
            <input type='text' name='lname' className='bg-black border-white border-2 w-full p-2'></input>
        </div>
        <div>
            <label className='text-white text-2xl' htmlFor='email'>Email address</label>
            <input type='text' name='email' className='bg-black border-white border-2 w-full p-2'></input>
        </div>
        <div>
            <label className='text-white text-2xl' htmlFor='country'>Country region</label>
            <input type='text' name='country' className='bg-black border-white border-2 w-full p-2'></input>
        </div>
        <div>
            <label className='text-white text-2xl' htmlFor='help'>How can help you?</label>
            <input type='text' name='help' className='bg-black border-white border-2 w-full p-2'></input>
        </div>
        </div>
        </div>
    },
    {
        faq:'Explore Internship Domains',
        ans:<div className='pr-20'>
        <h1 className='text-white font-bold text-[30px]'>want to look at current job listings</h1>
        <Link href='' className=''><span className='text-blue font-u'>SEARCH JOB AND SUBMIT YOUR RESUME</span></Link>
        <p className='text-white text-xl'>Accenture seeks a diverse range of proffesnols to delivar specialized capabulities and solutions to clients across all industries.</p>
        <h1 className='text-white font-bold text-[30px]'>Send us an Email</h1>
        <p className='text-white'>Please complete all fields below so that we are respond to enqery</p>
        <div className='flex flex-col gap-4'>
        <div>
            <label className='text-white text-2xl' htmlFor='fname'> First name</label>
            <input type='text' name='fname' className='bg-black border-white border-2 w-full p-2'></input>
        </div>
        <div>
            <label className='text-white text-2xl' htmlFor='lname'> Last name</label>
            <input type='text' name='lname' className='bg-black border-white border-2 w-full p-2'></input>
        </div>
        <div>
            <label className='text-white text-2xl' htmlFor='email'>Email address</label>
            <input type='text' name='email' className='bg-black border-white border-2 w-full p-2'></input>
        </div>
        <div>
            <label className='text-white text-2xl' htmlFor='country'>Country region</label>
            <input type='text' name='country' className='bg-black border-white border-2 w-full p-2'></input>
        </div>
        <div>
            <label className='text-white text-2xl' htmlFor='help'>How can help you?</label>
            <input type='text' name='help' className='bg-black border-white border-2 w-full p-2'></input>
        </div>
        </div>
    </div>
    },
    {
        faq:'For Job Seekers',
        ans:<div className='pr-20'>
            <h1 className='text-white font-bold text-[30px]'>want to look at current job listings</h1>
            <Link href='' className=''><span className='text-blue font-u'>SEARCH JOB AND SUBMIT YOUR RESUME</span></Link>
            <p className='text-white text-xl'>Accenture seeks a diverse range of proffesnols to delivar specialized capabulities and solutions to clients across all industries.</p>
            <h1 className='text-white font-bold text-[30px]'>Send us an Email</h1>
            <p className='text-white'>Please complete all fields below so that we are respond to enqery</p>
            <div className='flex flex-col gap-4'>
            <div>
                <label className='text-white text-2xl' htmlFor='fname'> First name</label>
                <input type='text' name='fname' className='bg-black border-white border-2 w-full p-2'></input>
            </div>
            <div>
                <label className='text-white text-2xl' htmlFor='lname'> Last name</label>
                <input type='text' name='lname' className='bg-black border-white border-2 w-full p-2'></input>
            </div>
            <div>
                <label className='text-white text-2xl' htmlFor='email'>Email address</label>
                <input type='text' name='email' className='bg-black border-white border-2 w-full p-2'></input>
            </div>
            <div>
                <label className='text-white text-2xl' htmlFor='country'>Country region</label>
                <input type='text' name='country' className='bg-black border-white border-2 w-full p-2'></input>
            </div>
            <div>
                <label className='text-white text-2xl' htmlFor='help'>How can help you?</label>
                <input type='text' name='help' className='bg-black border-white border-2 w-full p-2'></input>
            </div>
            </div>
        </div>
    },
    {
        faq:'News and Media Updates',
        ans: <div>
        <h1 className='text-white font-bold text-[50px] pb-6 border-b-2 border-solid border-white'>Media Contacts</h1>
        <div className='flex flex-row gap-6'>
        <div className='border-r-2 border-white'>
          <h2 className='text-white font-bold text-[30px] p-6'>ByteUprise corporate communications and media relations</h2>
          <div className='flex flex-row gap-4'>
            <div className='border-2 border-white p-4 rounded-xl'>
                <h1 className='text-white text-xl font-bold'>Pratik Dahat</h1>
                <p className='text-white text-xl'>pratikdahat01@gmail.com</p>
            </div>
            <div className='border-2 border-white p-4 rounded-xl'>
                <h1 className='text-white text-xl font-bold'>Pratik Dahat</h1>
                <p className='text-white text-xl'>pratikdahat01@gmail.com</p>
            </div>
          </div>
        </div>
        <div>
          <h2 className='text-white font-bold text-[30px]'>New Queries</h2>
          <div className='border-2 border-white p-4 rounded-xl'>
                <h1 className='text-white text-xl font-bold'>Pratik Dahat</h1>
                <p className='text-white text-xl'>pratikdahat01@gmail.com</p>
            </div>
        </div>
        </div>
    </div>
    }
 ]
const page = () => {
        const scrollContainerRef=useRef(null);
        const scrollLeft=()=>{
            if(scrollContainerRef.current){
                scrollContainerRef.current.scrollBy({left:-200,behavior:'smooth'});
            }
        };
        const scrollRight=()=>{
            if(scrollContainerRef.current){
                scrollContainerRef.current.scrollBy({left:200,behavior:'smooth'});
            }
        };

  return (
    <div className='bg-black'>
        <MarqueeScroll/>
        <div className='grid grid-cols-1 md:grid-cols-2 p-16'>
            <div className='relative overflow-hidden w-full'>
            <div className='basis-3/4 flex flex-row absolute animate-scroll-infinite'>
                <Image src={'/images/graduates.png'} alt='graduate' width={1400} height={690}></Image>
                <Image src={'/images/graduates.png'} alt='graduate' width={1400} height={690}></Image>
            </div>
            </div>
            <div className='px-16 basis-1/4'>
                <p className='text-[#8C52FF] text-[22px] font-bold'>Achievements</p>
                <h1 className='text-white text-[57px] font-bold'>CodeHelp graduates:Powering Top Tech Gaints</h1>
                <p className='text-white text-[22px]'>At ByteUprise, we’re a dedicated team with a passion for innovation, providing expert solutions in [core areas/services, e.g., UX/UI design, software development]. We work closely with clients to bring their visions to life</p>
            </div>
        </div>
        <section className='p-16'>
            <div className='flex flex-col items-center gap-6'>
                <button className='border-2 border-solid border-gray-300 px-6 py-4 text-lg rounded-full  text-white'>Benifits</button>
                <h1 className='text-white text-[60px]  font-bold mb-16'>Experience the key benefits
                </h1>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
               {ExperienceBenifits.map((item,index)=>(
                    <div key={index} className='flex flex-col gap-8 p-8 border-2 rounded-2xl border-[#8C52FF] bg-gradient-to-tl from-indigo-900 to-indigo hover:bg-gradient-to-tl from-[#8C52FF] via-[#000000] via-[#000000] to-[#000000] hover:transition-10ss '>
                        <img src={item.logo} alt="benifts"className='w-[60px] h-[60px]'/>
                        <h1 className='text-[25px] text-white font-bold'>{item.title}</h1>
                        <p className='text-[25px] text-white'>{item.description}</p>
                    </div>
                ))}
            </div>
        </section> 
        <section className='px-16 py-20'>
            <p className='text-white  text-center text-[40px]'>Any Questions? Answered.</p>
            <h1 className='text-white text-center text-[60px]  font-bold mb-16'>Frequently asked questions</h1>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                <div>
                    <Image src={'/images/faq.png'} alt='faq' width={550} height={520}></Image>
                </div>
                <div>
        {frequentfaqs.map((item, index) => (
            <div key={index} className="mb-6">
              <details className="group border-2 border-[#8C52FF] rounded-xl bg-black px-4">
                <summary className="flex justify-between items-center w-full p-4  cursor-pointer list-none bg-black">
                  <span className="text-white font-[FK Grotesk Neue Trial] font-semibold text-xl ml-6">
                    {item.question}
                  </span>
                  <svg width="24" height="14" viewBox="0 0 24 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                   <path fill-rule="evenodd" clip-rule="evenodd" d="M23.5227 2.96689L13.1523 13.3373C12.5159 13.9737 11.4841 13.9737 10.8477 13.3373L0.477287 2.96689C-0.159096 2.33051 -0.159096 1.29873 0.477287 0.662344C1.11367 0.025962 2.14545 0.025962 2.78183 0.662344L12 9.88052L21.2182 0.662345C21.8546 0.0259629 22.8863 0.0259629 23.5227 0.662345C24.1591 1.29873 24.1591 2.33051 23.5227 2.96689Z" fill="white"/>
                  </svg>
                </summary>
                <div className="bg-black border-t-2 border-[#8C52FF] p-4">
                  <p className='text-white text-xl mb-6'>{item.ans}</p> 
                  <button className='bg-[#8C52FF] text-white text-xl font-bold p-4 rounded-full'>Learn More</button>
                </div>
              </details>
            </div>
          ))}
          </div>
          </div>
        </section>
        <section className='px-16 py-20'>
            <h1 className='text-white text-center text-[55px]  font-bold mb-16'>ByteUprise news</h1>
            <div className='relative'>
                <div className='flex gap-6 overflow-x-auto scrollbar-hide' ref={scrollContainerRef}>
                {news.map((item,index)=>(
                  
                    <div key={index} className='flex flex-shrink-0 w-[1350px] h-[300px] gap-6 border-2 border-[#8C52FF] p-8 rounded-xl  mb-4'>
                        <Image src={item.image} alt='news' width={425} height={178}></Image>
                        <div>
                            <p className='text-white text-right text-[20px] font-boldt mb-4'>{item.date}</p>
                            <p className='text-white text-[30px] font-boldt'>{item.description}</p>
                        </div>
                     </div>
                   
                ))}
                </div>
                <div className='flex gap-4 mr-[500px]'>
                   <button className='bg-gray-700 p-4 text-xl text-white ' onClick={scrollLeft}>&#8592;</button>
                    <button className='bg-gray-700 p-4 text-xl text-white' onClick={scrollRight}>&#8594;</button>
                </div>
               
            </div>
        </section>
        <section className='px-16 py-20'>
            <h1 className='text-white text-center text-[60px]  font-bold mb-16'>For specific questions, get in touch below</h1>
        {specificfaqs.map((item, index) => (
            <div key={index} className="mb-6">
              <details className="group border-2 border-[#8C52FF] bg-black">
                <summary className="flex justify-between items-center w-full p-6 cursor-pointer list-none bg-gray">
                  <span className="text-white font-[FK Grotesk Neue Trial] font-semibold text-xl ml-6">
                    {item.faq}
                  </span>
                  <svg width="24" height="14" viewBox="0 0 24 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                   <path fill-rule="evenodd" clip-rule="evenodd" d="M23.5227 2.96689L13.1523 13.3373C12.5159 13.9737 11.4841 13.9737 10.8477 13.3373L0.477287 2.96689C-0.159096 2.33051 -0.159096 1.29873 0.477287 0.662344C1.11367 0.025962 2.14545 0.025962 2.78183 0.662344L12 9.88052L21.2182 0.662345C21.8546 0.0259629 22.8863 0.0259629 23.5227 0.662345C24.1591 1.29873 24.1591 2.33051 23.5227 2.96689Z" fill="white"/>
                  </svg>
                </summary>
                <div className="p-4 bg-black border-t border-blue-500">
                  {item.ans}
                </div>
              </details>
            </div>
          ))}
        </section>
        <Footer/>
    </div>
  )
}

export default page
