
import Footer from '@/components/footer'
import Hero from '@/components/Hero'
import Header from '@/components/Header/Header';
import Future from '@/components/services/future_business';
import ValuePage from '@/components/services/valuepage';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Future/>
      <ValuePage/>
      <Footer />
    </main>
  );
}