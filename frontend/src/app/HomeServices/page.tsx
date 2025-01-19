'use client'
import Footer from '@/components/footer'
import Hero from '@/components/Hero'
import Header from '@/components/Header/Header';
import Future from '@/components/services/future_business';
import ValuePage from '@/components/services/valuepage';
import ServicesPage from '@/components/services/ServicesAndTech'
import Empowering from '@/components/services/empowering';  
import Plan from '@/components/services/plan';
import Benefits from '@/components/services/benefits';  
import ByteupriseNews from '@/components/Internship/byteupriseNews';
import SpecificQue from '@/components/Internship/specificquestions';

export default function Home() {
  return (
    <main className='bg-black text-white'>
      <Header />
      <Hero />
      <Future/>
      <ValuePage/>
      <ServicesPage/>
      <Empowering/>
      <Plan/>
      <Benefits/>
      <ByteupriseNews/>
      <SpecificQue/>
      <Footer />
    </main>
  );
}

