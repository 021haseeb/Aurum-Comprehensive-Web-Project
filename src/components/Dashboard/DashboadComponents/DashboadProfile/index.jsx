import React, { useState, useEffect } from "react";
import DefaultLayout from '../../../../layout/DefaultLayout';
import { FaXTwitter } from 'react-icons/fa6';
import { AiOutlineVerified } from "react-icons/ai";
import Profile from '../../../../assets/Profile.png'
import CardDataStats from '../CardDataStats';

function DashboadProfile() {
    const [logedUser, setLogedUser] = useState({});
    useEffect(() => {
        
        var data =JSON.parse(localStorage.getItem('user'))
        debugger
        setLogedUser(JSON.parse(localStorage.getItem('user')))
        
      }, [])
    return (
        <DefaultLayout>
            <div className='flex items-center justify-between gap-10'>
                <div className="rounded-xl bg-[#272727] py-6 px-7.5 shadow-default  lg:w-[30%] lg:h-[9rem] px-5">
                    <div className="flex justify-between items-center">
                        <div className='flex justify-between gap-5'>
                            <img src={Profile} alt="" className='w-24 h-24 rounded-full' />
                            <div className='flex flex-col gap-5'>
                                <h4 className="text-base font-semibold text-white capitalize">
                                {logedUser?.firstName}
                                </h4>
                                <div className='flex gap-2'>
                                    <AiOutlineVerified className='text-yellow-500 bg-[#121212] p-1 rounded-full w-6 h-6' />
                                    <FaXTwitter className='text-yellow-500 bg-[#121212] p-1 rounded-full w-6 h-6' />
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
                <div className="rounded-xl bg-[#272727] grid  lg:w-[70%] lg:h-[9rem] px-5">
                    <div className='flex justify-around items-center' >
                        {/* <CardDataStats UserId="User Id" IdNumber="836971062" />
                        <CardDataStats UserId="VIP Level" IdNumber="Regular User" /> */}
                        {/* <CardDataStats UserId="User Type" IdNumber="Personal" /> */}
                        {/* <CardDataStats UserId="Following" IdNumber="10" /> */}
                        {/* <CardDataStats UserId="Followers" IdNumber="10" /> */}
                    </div>
                </div>
            </div>

        </DefaultLayout>
    );
}

export default DashboadProfile