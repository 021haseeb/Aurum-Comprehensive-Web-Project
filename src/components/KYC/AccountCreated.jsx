import React from 'react'
import Account from '../../assets/Account.svg';
import verfication from '../../assets/verfication.svg';
import VideoPlay from '../../assets/VideoPlay.svg';
import Prize from '../../assets/Prize.svg';
import HeadingDesc from './KycComponents/HeadingDesc';
import { CVU, Created } from './KycComponents/AccountCreated';
import LoginAndSign from '../button/LoginAndSign';
import { Link } from 'react-router-dom';

function AccountCreated() {

  return (
    <section className="">
      <div className="flex justify-center items-center">
        <div className="rounded-lg  w-[550px] ">
          <div className="px-5 py-2">
            <div className=''>
              <HeadingDesc
                heading="Account Created"
                desc="Please process to complete identity verification"
              />
              <div className='flex flex-col justify-between gap-6 ml-10 py-6 '>
                <Created img={Account} heading="Created Account" detail="Enter your account details." />
                <CVU img={verfication} heading="Verification Identity"
                  detail="Verify your identity to protect your account."
                  vediolink="How to verify my identity" VideoIcon={VideoPlay} vediotext="How to verify my identity" ComingSoon="(Coming Soon)" />
                <Created img={Prize} heading="Unlock Prize" detail="View Unloack Prize Comming Soon." />
              </div>
              {/* <Link to="/KYC">
                <div className='sticky'>
                  <LoginAndSign Text="Verify Now" />
                </div>
              </Link> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AccountCreated