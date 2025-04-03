import React from "react";

function Refundpage() {
  return (
    <div className="min-h-screen bg-black flex justify-center pt-16 h-460">
      <div className="w-full  bg-black text-white shadow-lg rounded-lg overflow-hidden h-460">
        <div className="bg-[#8c52ff] text-white text-center py-4  h-460 ">
          <h1 className="text-2xl font-bold p-12">
            Refund & Cancellation Policy
          </h1>
        </div>
        <div className="p-12">
          <h2 className="text-xl font-semibold ">
            ByteUprise - Non-Refundable Refund & Cancellation Policy
          </h2>
          <p className="text-sm text-gray-300">
            Last Updated: January 01, 2024
          </p>

          <div className="mt-4">
            <h3 className="text-lg font-bold">1. Non-Refundable Policy:</h3>
            <p className="text-gray-300">
              At ByteUprise, certain products and services are non-refundable.
              By enrolling in our courses or using our services, you acknowledge
              and agree to the terms outlined in this non-refundable refund and
              cancellation policy.
            </p>
          </div>

          <div className="mt-4">
            <h3 className="text-lg font-bold">2. Non-Refundable Items:</h3>
            <p className="mt-2 text-gray-300 font-semibold">
              The following items are non-refundable:
            </p>
            <ul className="list-disc pl-6 text-gray-300">
              <li>Course enrollments and subscriptions</li>
              <li>Digital products or downloadable content</li>
              <li>Any personalized or customized services</li>
            </ul>
          </div>

          <div className="mt-4">
            <h3 className="text-lg font-bold">3. Cancellation by Learner:</h3>
            <p className="text-gray-300">
              Learners are not eligible for a refund for non-refundable items or
              services.
            </p>
            <p className="text-gray-300">
              If you wish to cancel a non-refundable item or service, please be
              aware that the cancellation will not result in a refund.
            </p>
          </div>

          <div className="mt-4">
            <h3 className="text-lg font-bold">
              4. Cancellation by ByteUprise:
            </h3>
            <p className="text-gray-300">
              ByteUprise reserves the right to cancel a course or service for
              reasons including, but not limited to, unavailability of
              resources, unforeseen circumstances, or if a learner violates the
              terms of service.
            </p>
            <p className="text-gray-300">
              In the event of a cancellation by ByteUprise, learners will be
              notified, and any payment made for the non-refundable Items or
              services will not be refunded.
            </p>
          </div>

          <div className="mt-4">
            <h3 className="text-lg font-bold">5. Contact Us:</h3>
            <p className="text-gray-300">
              If you have any questions about our Non-Refundable Refund &
              Cancellation Policy, please contact our support team at
              <span className="font-semibold"> byteuprise@gmail.com</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Refundpage;