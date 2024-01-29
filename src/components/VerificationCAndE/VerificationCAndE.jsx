import React, { useRef, useState } from 'react'
import './index.css'
import LoginAndSign from '../button/LoginAndSign'
import EmailVerification from './EmailVerification'
import SmsVerification from './SmsVerification'

function VerificationCAndE() {
  const [phoneOtp, setPhoneOtp] = useState(new Array(4).fill(''));
  const [emailOtp, setEmailOtp] = useState(new Array(4).fill(''));
  const [activeOTPIndex, setActiveOTPIndex] = useState(0);
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault()
    debugger
    const phoneOtpString = phoneOtp.join('');
    const emailOtpString = emailOtp.join('');
    console.log(e)
  }


  return (
    <div className="flex justify-center items-center my-10 ">
      <div className="rounded-lg shadow  bg-[#1B1B1B] p-10 w-[550px] " >
        <h1 className='text-white font-semibold text-xl'> Please enter the OTP's to verify your Account</h1>
        <div className=''>
          <form action="" onSubmit={handleSubmit}>
            <div className="flex flex-col ">
              <div>
                <SmsVerification setPhoneOtp={setPhoneOtp} phoneOtp={phoneOtp} />
              </div>

              <hr className='my-10  border-[#404040]' />
              {/* Email */}
              <EmailVerification setEmailOtp={setEmailOtp} emailOtp={emailOtp} />
              <div className="flex flex-col space-y-5 md:mt-10 ">
                <LoginAndSign Text="Confirm OTP" />

                <div className="flex flex-row items-center justify-center text-center text-sm font-medium space-x-1 text-gray-500">
                  <p>Didn't recieve Code?</p> <a className="flex flex-row items-center text-yellow-500" href="http://" target="_blank" rel="noopener noreferrer">Resend</a>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default VerificationCAndE