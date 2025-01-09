// import Image from "next/image";
import Footer from '@/components/footer'
import Future from '@/components/services/future_business'; // Adjust the path as necessary

export default function Home() {
  return (
    <> 
      <main>
      <Future />
      <Footer />
      </main>
    </>
  );
}