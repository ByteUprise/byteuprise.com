'use client'
import Footer from '@/components/footer'
import Hero from '@/components/Hero'
import Header from '@/components/Header/Header';
import Future from '@/components/services/Shaping_future_business';
import ValuePage from '@/components/services/FromVisionValuepage';
import ServicesPage from '@/components/services/ServicesAndTechWithMeets'
import Empowering from '@/components/services/EmpoweringBusinesses';  
import Plan from '@/components/services/plans';
import Benefits from '@/components/services/ExperienceKeyBenefits';  
import ByteupriseNews from '@/components/Internship/byteupriseNews';
import SpecificQue from '@/components/Internship/specificquestions';

export default function Home() {
  return (
    <main className='bg-white text-gray-900'>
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

