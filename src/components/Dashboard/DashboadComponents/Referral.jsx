import React from 'react'
import Bgreferal from '../../../assets/Bgreferal.png'
import LoginAndSign from '../../button/LoginAndSign'
import ReferralClipboard from '../ReferralComponent/ReferralClipboard'
import CardDataStats from './CardDataStats'
import { Link } from 'react-router-dom'
import { RightOutlined } from '@ant-design/icons';

function Referral() {
    return (
        <div className='flex flex-col justify-center items-center gap-10 '>
            <div className={`lg:h-[410px]  w-full hidden  lg:flex  justify-center items-center`}
                style={{
                    backgroundImage: `url(${Bgreferal})`,
                    backgroundSize: '100% ',
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "cover",
                }}>

                <div className='flex justify-between  p-10 '>
                    <div className="lg:w-[50%]  mx-[2.5rem] 2xl:px-10 flex-col justify-center items-center">
                        <h1 className='text-white text-6xl font-semibold'>Get more advantage for Trading.</h1>
                    </div>
                    <div className=" lg:w-[50%]  p-10  rounded-lg bg-black flex items-center justify-center  ">
                        <div className='flex flex-col gap-3  w-full'>
                            <ReferralClipboard text={JSON.parse(localStorage.getItem('user'))?.referralCode} onClick/>
                            <ReferralClipboard text={`https://aurummt.com/Register/${JSON.parse(localStorage.getItem('user'))?.referralCode} `} />
                            <LoginAndSign Text="Invite Friends" />
                        </div>
                    </div>
                </div>
            </div>
            {/*  */}
            <div className='lg:px-[8rem] 2xl:px-[13rem] w-full'>
                <div className='flex justify-between items-center  mb-3 px-1'>
                    <div className='flex gap-3'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" className="w-10 h-10">
                            <path d="M12 18a8 8 0 100-16v8l-5.657 5.657A7.975 7.975 0 0012 18z" fill="url(#authenticator-google-g_svg__paint0_linear)"></path>
                            <path d="M12 10l-5.657 5.657A8 8 0 0112 2v8zM13 20h7v2h-7zM4 20h7v2H4z" fill="#76808F">
                            </path>
                            <defs>
                                <linearGradient id="authenticator-google-g_svg__paint0_linear" x1="13.172" y1="18" x2="13.172" y2="2" gradientUnits="userSpaceOnUse">
                                    <stop offset="0.333" stop-color="#F0B90B"></stop>
                                    <stop offset="1" stop-color="#FBDA3C"></stop>
                                </linearGradient>
                            </defs>
                        </svg>
                        <h1 className="lg:text-3xl  font-semibold text-white capitalize">
                            Overview
                        </h1>
                    </div>
                    <Link to="#">
                        <h1 className="lg:text-md  text-yellow-500 capitalize">
                            View Top Referrers <RightOutlined />
                        </h1>
                    </Link>


                </div>
                <div className="rounded-lg  bg-[#272727] grid  lg:w-full p-5 ">
                    <div className='flex justify-around items-cente ' >
                        <CardDataStats UserId="User Id" IdNumber="0" />
                        <CardDataStats UserId="Total Referrals" IdNumber="0" />
                        <CardDataStats UserId="Successful Referrals" IdNumber="0" />
                    </div>
                    {/* <h1 className="lg:text-md pl-20 text-zinc-400 flex justify-start  items-center capitalize h-10 mt-5 ">
                        Your account has not been verified yet.{' '} <span className='text-sm ml-5 text-red-600 font-semibold bg-black/80 rounded py-1 px-2'> Rejected</span>
                    </h1> */}

                </div>


            </div>
        </div>
    )
}

export default Referral