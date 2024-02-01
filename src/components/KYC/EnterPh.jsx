import React, { useState } from "react";
import LoginAndSign from '../button/LoginAndSign';
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import HeadingDesc from './KycComponents/HeadingDesc';

function EnterPh() {
  const [Number, setNumber] = useState("Us");
  return (
    <section className="">
      <div className="flex justify-center items-center my-10">
        <div className="rounded-lg shadow bg-[#1B1B1B] w-[550px]   h-[40rem]">
          <div className="p-10 space-y-2 md:space-y-2 sm:p-8">
            <div className="px-10 my-10">
              <HeadingDesc
                heading="Enter Phone Number"
                desc="Enter your phone number to be used for your account."

              />

              <div className="my-10 mb-[17rem]">
                <PhoneInput
                  country={Number}
                  placeholder="Enter Phone Number"
                  onChange={(value) => { setNumber(value) }}
                  inputStyle={{
                    background: 'rgba(0, 0, 0, 0)',
                    border: '1px solid #4d4d4d', // Light gray border
                    fontFamily: 'Poppins, sans-serif', // Use Poppins font or your preferred font
                    fontSize: '16px', // Adjust the font size to your preference
                    width: '100%', // Make it full width
                    height: '50px', // Adjust the height as needed
                    color: 'white'

                  }}

                />
              </div>
              <LoginAndSign Text="Continue" />
            </div>
          </div>
        </div>


      </div>
    </section>
  )
}

export default EnterPh