/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import DefaultLayout from '../../../layout/DefaultLayout'
import Profile from '../../../assets/Profile.png'
import Flag from '../../../assets/Flag.svg'
import { Link } from 'react-router-dom'

function DashboadIdentification() {
    const [logedUser, setLogedUser] = useState({});
    useEffect(() => {
        setLogedUser(JSON.parse(localStorage.getItem('user')))

    }, [])
    return (
        <DefaultLayout>
            <div className='text-white flex justify-between items-center '>
                <h1 className="md:text-2xl text-xl font-semibold text-white capitalize">
                    Identification
                </h1>
                <div className='flex justify-start gap-5  w-[9rem] md:w-[17rem]'>
                    <div className="relative flex items-center   cursor-pointer">
                        <img
                            src={Profile}
                            alt="profile"
                            className="w-10 h-19 md:w-14 md:h-14 rounded-full" />
                        <span className="-top-1 md:-top-2 md:left-9 left-7 absolute  md:w-6 md:h-6 w-5 h-5   rounded-full">
                            <img src={Flag} alt="" className="rounded-full" />
                        </span>
                    </div>
                    <div className='flex flex-col  gap-2'>
                        <h4 className="text-sm md:text-base font-semibold text-white capitalize">
                            {logedUser?.firstName}
                        </h4>
                        {logedUser?.kycVerified === "Rejected" && <div className='text-sm  text-red-600 font-bold'>Rejected</div>}
                        {logedUser?.kycVerified === "Verified" && <div className='text-sm  text-green-600 font-bold'>Verified</div>}
                        {logedUser?.kycVerified === "in Review" && <div className='text-sm  text-yellow-600 font-bold'>In Review</div>}
                        {logedUser?.kycVerified === "Pending" && <div className='text-sm  text-yellow-600 font-bold'>Pending</div>}
                    </div>
                </div>
            </div>
            <hr className="border-gray-700  md:my-10 my-5 " />
            <div className='flex flex-col md:flex md:flex-row justify-between md:gap-10 gap-5'>
                <div className='w-full md:w-[70%] rounded-xl bg-[#272727] h-[15rem] grid'>
                    <div className=' flex flex-col justify-center  gap-5 mx-10'>
                        <h1 className="text-xl font-semibold text-white capitalize">KYC </h1>
                        <div className=''>
                            {/* <div className='text-sm text-red-600 font-semibold'>Rejected</div>
                            <div className='text-sm text-red-500 '>The document/photo you have provided appears to be edited. Please only submit original documents/photos.</div> */}
                        </div>
                        <div className='text-sm text-white '>You must complete your KYC (Know Your Customer) process for your account before you are able to trade.</div>
                        <div className='w-full flex justify-between items-center gap-5 '>
                            <Link to="/KYC" className='w-full'>
                                <button className='bg-yellow-500 rounded-lg w-full  flex justify-center items-center p-2'>
                                    <p className='text-base'>Start From Beginning</p>
                                </button>
                            </Link>
                            {/* <button className='bg-gray-700 text-white rounded-lg w-[50%]  flex justify-center items-center p-2'>
                                <p className='text-base'>Start from Begning</p>
                            </button> */}
                        </div>
                    </div>
                </div>
                <div className='w-full md:w-[30%] rounded-xl bg-[#272727] h-[15rem]'>
                </div>
            </div>

        </DefaultLayout >
    )
}

export default DashboadIdentification