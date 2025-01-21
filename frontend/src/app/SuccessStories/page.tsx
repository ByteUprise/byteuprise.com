
import Footer from '@/components/footer'
import Header from '@/components/Header/Header'
import React from 'react'
import Image from 'next/image'
import Byteuprisemorquee from '@/components/byteuprisemorquee'
import ReadMorebutton from '@/components/Buttons/ReadMorebutton'
const successStories=[
    {
        name:'MoKeriy',
        image:'/images/success.png', 
        color:'bg-[#E3FDFF]'
    },
    {
        name:'MoKeriy',
        image:'/images/success.png', 
        color:'bg-[#F3E3FF]'
    },
    {
        name:'MoKeriy',
        image:'/images/success.png', 
        color:'bg-[#FBFFE3]'
    },
    {
        name:'MoKeriy',
        image:'/images/success.png', 
        color:'bg-[#6DC1B8]'
    },
    {
        name:'MoKeriy',
        image:'/images/success.png', 
        color:'bg-[#E3F3FF]'
    }
]
const interns=[
    {
        name:'AMIT SINGH',
        domain:'Web developer',
        image:'/images/intern2.png'
    },
    {
        name:'POOJA CHOPRA',
        domain:'UI/UX designer',
        image:'/images/intern1.png'
    },
    {
        name:'POOJA CHOPRA',
        domain:'UI/UX designer',
        image:'/images/intern3.png'
    },
    {
        name:'POOJA CHOPRA',
        domain:'UI/UX designer',
        image:'/images/intern4.png'
    },
    {
        name:'POOJA CHOPRA',
        domain:'UI/UX designer',
        image:'/images/intern5.png'
    },
    {
        name:'POOJA CHOPRA',
        domain:'UI/UX designer',
        image:'/images/intern6.png'
    }
]
const Stories=[
    {
        photo:'/images/success.png',
        company:'Nietsche',
        logo:'/storieslogo1.png',
        color:'bg-[#3E2DB2]',
        textColor:'text-[#FF4405]'
    },
    {
        photo:'/images/success.png',
        company:'AcmeCorp',
        logo:'/storieslogo2.png',
        color:'bg-[#8AFFBB]',
        textColor:'text-[#181D27]'
    },
    {
        photo:'/images/success.png',
        company:'Boltshift',
        logo:'/storieslogo3.png',
        color:'bg-[#B1723F]',
         textColor:'text-[#181D27]'
    },
    {
        photo:'/images/success.png',
        company:'cloudWatch',
        logo:'/storieslogo4.png',
        color:'bg-[#D27AC7]',
         textColor:'text-[#181D27]'
    },
    {
        photo:'/images/success.png',
        company:'Spherule',
        logo:'/storieslogo5.png',
        color:'bg-[#D5C6A4]',
         textColor:'text-[#181D27]'
    },
    {
        photo:'/images/success.png',
        company:'Nietsche',
        logo:'/storieslogo6.png',
        color:'bg-[#025F71]',
         textColor:'text-[#]'
    }
]
const companies=[
    {
        name:'Quotient',
        logo:'/quotient.png'
    },
    {
        name:'Hourglass',
        logo:'/hourglass.png'
    },
    {
        name:'FeatherDev',
        logo:'/featherdev.png'
    },
    {
        name:'Hourglass',
        logo:'/hourglass.png'
    },
    {
        name:'FeatherDev',
        logo:'/featherdev.png'
    },
    {
        name:'Sphererule',
        logo:'/spherule.png'
    },
    {
        name:'LightBox',
        logo:'/lightbox.svg'
    },
    {
        name:'Catalog',
        logo:'/catalog.png'
    },
    {
        name:'LightBox',
        logo:'/lightbox.svg'
    },
    {
        name:'Catalog',
        logo:'/catalog.png'
    },
{
    name:'Sphererule',
    logo:'/spherule.png'
},
{
    name:'LightBox',
    logo:'/lightbox.svg'
},
{
    name:'Catalog',
    logo:'/catalog.png'
},
{
    name:'LightBox',
    logo:'/lightbox.svg'
},
{
    name:'Catalog',
    logo:'/catalog.png'
},
]
const Success = () => {
  return (
    <div className='bg-black text-white min-h-screen relative'>
        <Header/>  
        <section className='border-t-2 border-solid border-[#8C52FF]'>
            <h1 className='text-white text-center text-5xl font-bold font-NeueMontreal mb-4 mt-16'>Success Stories</h1>
            <p className='text-white text-center text-lg font-Montserrat mb-16'>View our client testimonial videos and hear from some of our favorite clients.</p>
            <div className=' bg-[url("/bg.png")] sm:min-h-w-[640px] md:min-w-[768px] lg:min-h-w-[1024px] h-[500px] '>
            <div className='relative top-[80px]'>
            <div className='bg-[#909090] flex flex-row items-center overflow-x-auto scrollbar-hide gap-6'>
            {successStories.map((item,index)=>(
                <div key={index} className={`flex flex-row flex-shrink-0 gap-16 w-[700] h-[260] px-10 pt-10 ${item.color}`}>
                    <div className='relative overflow-hidden '>
                    <Image src={item.image} alt='success' width={230} height={200} className=' relative'></Image>
                    {/* <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" className='p-4 hover:stroke-white  stroke-[#8C52FF] hover:bg-[#8C52FF] rounded-full bg-white top-[-215px]  relative' >
                     <path d="M10.417 36.1118V13.8895C10.417 12.0571 10.417 11.1399 10.8026 10.5977C11.1392 10.1245 11.6579 9.81384 12.2338 9.73956C12.8934 9.65449 13.7024 10.086 15.3181 10.9477L36.1514 22.0588L36.159 22.0621C37.9446 23.0144 38.8377 23.4908 39.1307 24.1257C39.3863 24.6796 39.3863 25.3189 39.1307 25.8728C38.8373 26.5086 37.942 26.9869 36.1514 27.9419L15.3181 39.053C13.7013 39.9153 12.8937 40.3451 12.2338 40.26C11.6579 40.1857 11.1392 39.8751 10.8026 39.4019C10.417 38.8597 10.417 37.9442 10.417 36.1118Z"  strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>   */}
                    <a href='/video.mp4' target='-blank'>
                        <Image src={'/images/Play-1.svg'} alt='play' width={60} height={60} className='p-4   rounded-full bg-white top-[-215px]  relative'></Image>
                    </a>
                    </div>
                    <div className='flex flex-col items-center '>
                        <Image src={'/images/monkey.png'} alt='monkey' width={150} height={100} className=''></Image>
                        <h1 className='text-2xl text-black font-bold'>{item.name}</h1>
                    </div>
                </div>
            ))} 
            </div>
            </div> 
            </div>
        </section>
       <Byteuprisemorquee/>
       <section className='mt-16 pl-16 mb-16'>
        <h1 className='text-white font-bold text-5xl mb-6'>WHAT OUR <span className=' text-transparent bg-clip-text bg-gradient-to-r from-[#FF5283] via-[#C852BE] to-[#8C52FF] '>INTERNS</span><br/> SAYS ABOUT <span className='text-transparent bg-clip-text bg-gradient-to-r from-[#344FFF]  to-[#8C52FF]'>BYTEUPRISE</span></h1>
        <p className='text-white text-xl mb-16'>ByteUprise is a service-based software development company dedicated  to connecting<br/>
                businesses with innovative technology solutions, empowering them to transform ideas into
                impactful digital products</p>
                <div className='relative'>
        <div className='flex flex-row items-center overflow-x-auto scrollbar-hide gap-6'>
           {interns.map((item,index)=>(
            <div className='flex flex-row flex-shrink-0  gap-4 bg-white rounded-2xl w-[600px]  px-4 relative' key={index}>
                <Image src={item.image} alt='intern' width={200} height={70}  className='px-6'></Image>
                <div className='flex flex-col gap-4 py-4'>
                    <Image src={'/images/quote.png'} alt='quote' width={60} height={60}></Image>
                    <h1 className='text-black text-xl font-bold'>Empowering Interns to Thrive and Innovate at ByteUprise</h1>
                    <p className='text-black'>Working as an intern at ByteUprise was an incredible learning experience! The supportive team and real-world projects helped me grow both professionally and personally.</p>
                    <div>
                        <h2 className='text-black font-bold'>{item.name}</h2>
                        <p className='text-black'>{item.domain}</p>
                    </div>
                </div>
            </div>
           ))} 
        </div>
        </div>
       </section>
       <section className='px-4 lg:px-8 mb-16'>
        <h1 className='text-white font-bold text-4xl text-center mb-16'>Read stories from teams like yours</h1>
        <div className='grid grid-cols-1 md:grid-cols-2 '>
        {Stories.map((item,index)=>(
            <div key={index} className='flex flex-col p-8 '>
                <div  className='flex flex-row  bg-black-900   mb-4'>
                    <div className='relative  overflow-hidden  rounded-l-2xl bg-[#BFBFBF] w-[230px] h-[200px] md:w-[400px] md:h-[350px]'>
                    <img src={'/images/success.png'} alt='success'  className=' px-4 md:px-8 lg:px-16 relative w-[400px] h-full md:h-[625px] top-[70px] md:top-[20px] '/>
                    </div>
                    <div className={`flex items-center rounded-r-2xl md:gap-6  md:p-8  ${item.color}`}>
                        <img src={item.logo} alt='logo' className='w-[30px] h-[30px]'/>
                        <h1 className={` text-xl md:text-2xl font-bold px-8 md:px-0  ${item.textColor}`}>{item.company}</h1>
                    </div>
                </div>
                <div className='flex-1'>
                    <h2 className='text-white font-bold text-xl mb-4'>Design agency Nietzsche manages clients and projects in one place with ByteUprise</h2>
                    <p className='text-gray-600 text-lg mb-4'>Nietzsche is a design agency founded in 2017. We spoke with their co-founders, Bobby Barrett and Jillian McTigue, about how they manage clients and projects in one place with ByteUprise.</p>
                    <ReadMorebutton/>
                </div>
            </div>
            ))}
        </div>
       </section>
       <section className='mb-16 px-4'>
       <h1 className='text-white font-bold text-4xl text-center mb-16'>We’ve built  partnerships <br/>with the ambitious brands across the globe</h1>
       <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 md:px-20 gap-16'>
        {companies.map((item,index)=>(
            <div key={index} className='flex items-center gap-4'>
                <Image src={item.logo} alt='logo' width={30} height={30} className=''></Image>
                <h1 className='text-white font-bold text-xl hover:text-[#8C52FF]'>{item.name}</h1>
            </div>
        ))}
       </div>
       </section>
        <Footer/>
    </div>
  )
}

export default Success