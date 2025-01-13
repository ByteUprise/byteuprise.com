
import Footer from '@/components/footer'
import Hero from '@/components/Hero'
import Header from '@/components/Header/Header';
import Future from '@/components/services/future_business';
import ValuePage from '@/components/services/valuepage';
import ServicesPage from '@/components/services/ServicesAndTech'

export default function Home() {
  return (
    <main className='bg-black text-white'>
      <Header />
      <Hero />
      <Future/>
      <ValuePage/>
      <ServicesPage/>
      <Footer />
    </main>
  );
}

