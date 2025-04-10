// src/app/Careers/ApplyNow/page.tsx
"use client";

import Header from "@/components/Header/Header";
import Footer from "@/components/footer";

const ApplyNow = () => {
  return (
    <main className="bg-black text-white min-h-screen">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12 mt-[100px]">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            ByteUprise Internships
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
            Take the first step towards your tech career with ByteUprise. 
            Fill out the form below to apply for our internship program.
          </p>
        </div>

        <div className="flex justify-center items-center">
          <div className="w-full max-w-4xl bg-gray-900/30 rounded-2xl p-4 md:p-8 flex justify-center">
            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLSd-5LlEW_oR48zVVG7neqacmlKNeInJEGlnua76bqevheQaRg/viewform?embedded=true"
              width={640}
              height={4158}
              frameBorder={0}
              marginHeight={0}
              marginWidth={0}
              className="rounded-xl mx-auto"
              title="ByteUprise Internship Application Form"
            >
              Loading…
            </iframe>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
};

export default ApplyNow;
