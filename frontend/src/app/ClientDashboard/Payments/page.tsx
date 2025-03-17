import React from 'react'
import Head from '../ProjectClient/Head'
import Invoice from '@/app/UserDashboard/PaymentAndSubs/Invoice'
import Subscription from '@/app/UserDashboard/PaymentAndSubs/Subscription'
const Data = [
    {
      totalAmt: "Total Paid",
      amount: "$2,459.00",
      time: "This month",
    },

    {
        totalAmt: "Active Subscriptions ",
        amount: "3",
        time: "Plans",
      },
  
      {
        totalAmt: "Next Payment",
        amount: "$899.00",
        time: "Due in 15 days",
      },
  ];
const Payments = () => {
  return (
    <div className='bg-black text-white'>
        <Head/>
        <div className="flex gap-4 mt-10 flex-wrap justify-center px-4 mx-[20px] md:mx-[70px]">
  {Data.map((item, index) => (
    <div key={index} className="h-auto w-full lg:w-[32%] bg-custom-gradient-2 hover:bg-custom-gradient border border-[#8C52FF] rounded-[10px]">
      <div className="flex justify-between pt-5 pl-6 pr-6">
        <div>
          <p>{item.totalAmt}</p>
          <p className="text-[32px] font-bold">{item.amount}</p>
        </div>
        <div>
          <p className="text-[12px] text-[#8C52FF]">{item.time}</p>
        </div>
      </div>
    </div>
  ))}
</div>

        <Invoice/>
        <section>
            <h1 className='text-[30px] mx-[20px] md:mx-[70px]'>Active subscriptions</h1>
        <Subscription/>
        </section>
    </div>
  )
}

export default Payments