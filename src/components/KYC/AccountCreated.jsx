import React from 'react'
import LoginAndSign from '../button/LoginAndSign';
import Account from '../../assets/Account.svg';
import verfication from '../../assets/verfication.svg';
import VideoPlay from '../../assets/VideoPlay.svg';
import Prize from '../../assets/Prize.svg';
import HeadingDesc from './KycComponents/HeadingDesc';

function AccountCreated() {
  return (
    <section className="">
      <div className="flex justify-center items-center my-10 ">
        <div className="rounded-lg shadow  bg-[#1B1B1B]  w-[550px] h-[40rem]">
          <div className="p-10 space-y-2 md:space-y-2 sm:p-8">
            <div className='px-10 my-10'>
              <HeadingDesc
                heading="Account Created"
                desc="Please process to complete identity verification"
              />

              <div className='flex flex-col justify-between gap-10 ml-10 py-16'>
                <div className='flex  items-start gap-6'>
                  <img src={Account} alt="" className='w-7 h-7 mt-2' />
                  <div className=''>
                    <h1 className='text-lg font-semibold leading-8 tracking-tight md:text-lg  text-white'>Created Account</h1>
                    <p className="text-sm text-[#797979]">Enter your account details.</p>
                  </div>
                </div>
                {/*  */}
                <div className='flex items-start gap-6'>
                  <img src={verfication} alt="" className='w-7 h-7 mt-2' />
                  <div className=''>
                    <h1 className='text-lg font-semibold leading-8 tracking-tight md:text-lg  text-white'>Verification Identity</h1>
                    <p className="text-sm text-[#797979]">Verify your identity to protect your account.</p>
                    <div className='flex justify-start items-end  gap-3'>
                      <img src={VideoPlay} alt="" className='bg-gray-500 w-4 h-4 rounded-full ' />
                      <a href='/'>
                        <p className="text-sm mt-2 text-[#797979] underline">How to verify my identity <span className='text-[#FEBA12] text-xs underline-none'> (Coming Soon) </span></p>
                      </a>

                    </div>

                  </div>
                </div>
                {/*  */}
                <div className='flex  items-start gap-6'>
                  <img src={Prize} alt="" className='w-7 h-7 mt-2' />
                  <div className=''>
                    <h1 className='text-lg font-semibold leading-8 tracking-tight md:text-lg  text-white'>Unlock Prize</h1>
                    {/* <p className="text-sm text-[#797979]">Enter your account details.</p> */}
                  </div>
                </div>
                {/*  */}
              </div>
              <div className='sticky'>
                <LoginAndSign Text="Verify Now" />
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AccountCreated