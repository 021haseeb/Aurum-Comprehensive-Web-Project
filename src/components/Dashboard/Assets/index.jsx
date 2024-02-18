import React, { useEffect, useState } from 'react'
import DefaultLayout from '../../../layout/DefaultLayout'
import { FaRegEye, FaEyeSlash } from "react-icons/fa";
import AssetsButton from './AssetsButton';

function Assets() {
    const [isEyeOpen, SetEyeOpen] = useState(false);
    const [estimatedBalance, setEstimatedBalance] = useState(0);

    useEffect(() => {
        if (JSON.parse(localStorage.getItem("user"))) {
            if (JSON.parse(localStorage.getItem("user"))?.estimatedBalance) {
                setEstimatedBalance(JSON.parse(localStorage.getItem("user"))?.estimatedBalance)
            }
        }
    }, [])
    return (
        <DefaultLayout>
            <div className='flex flex-col md:flex md:flex-row  items-center justify-between md:gap-10 gap-5 text-white'>
                <div className="rounded-xl bg-[#272727] py-6 px-7.5 shadow-default w-full px-5">

                    <div className='w-full flex flex-col md:flex md:flex-row justify-between gap-5 items-start'>

                        <div className='flex flex-col justify-start gap-2 '>
                            <span className='flex items-center gap-4'>
                                <h1 className='text-xl md:text-2xl font-semibold'>Aurum Balance</h1>

                                {(isEyeOpen === false) ?
                                    <FaRegEye className='text-yellow-500' onClick={() => SetEyeOpen(!isEyeOpen)} /> :
                                    <FaEyeSlash onClick={() => SetEyeOpen(!isEyeOpen)} />}
                            </span>

                            <h1 className='text-2xl font-semibold'>{(isEyeOpen === false) ? `${estimatedBalance} ` : '*****'} <span className='text-yellow-500 text-sm font-mono'>BHD</span></h1>
                            <h1 className='text-sm font-mono'>≈ BHD {(isEyeOpen === false) ? `${estimatedBalance} ` : '*****'}</h1>
                        </div>

                        <div className=' flex justify-between items-center gap-5 '>
                            <AssetsButton text="Deposit" />
                            <AssetsButton text="Withdraw" />
                            <AssetsButton text="Transfer" />
                        </div>

                    </div>
                </div>

            </div>
        </DefaultLayout>
    )
}

export default Assets