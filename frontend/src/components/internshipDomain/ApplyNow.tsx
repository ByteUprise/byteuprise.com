import React from 'react'
import Submitapplicationbutton from '../Buttons/Submitapplicationbutton'
const ApplyNow = () => {
  return (
    <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-white text-2xl" htmlFor="fname">
                {" "}
                Full Name
              </label>
              <input
                type="text"
                name="fname"
                className="bg-black border-white border-2 w-full h-[75px] p-2"
              ></input>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-white text-2xl" htmlFor="email">
                Email 
              </label>
              <input
                type="text"
                name="email"
                className="bg-black border-white border-2 w-full h-[75px] p-2"
              ></input>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-white text-2xl" htmlFor="portfolio">
                Portfolio URL
              </label>
              <input
                type="text"
                name="country"
                className="bg-black border-white border-2 w-full h-[75px]  p-2"
              ></input>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-white text-2xl" htmlFor="help">
               Why are you intrested in this internship
              </label>
              <input
                type="text"
                name="help"
                className="bg-black border-white border-2 w-full h-[200px] p-2"
              ></input>
            </div>
            <Submitapplicationbutton/>
          </div>
  )
}

export default ApplyNow