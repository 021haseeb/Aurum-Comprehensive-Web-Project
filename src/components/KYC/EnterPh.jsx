import React, { useState } from "react";
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import HeadingDesc from './KycComponents/HeadingDesc';
import LoginAndSign from "../button/LoginAndSign";

function EnterPh() {
  const [Number, setNumber] = useState("Us");
  return (
    <section className="">
      <div className="flex justify-center items-center">
        <div className="rounded-lg  w-[550px] ">
        <div className="px-5 py-2">
            <div className=''>
              <HeadingDesc
                heading="Enter Phone Number"
                desc="Enter your phone number to be used for your account."

              />

              <div className="my-10">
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
              {/* <LoginAndSign Text="Continue" /> */}
            </div>
          </div>
        </div>


      </div>
    </section>
  )
}

export default EnterPh