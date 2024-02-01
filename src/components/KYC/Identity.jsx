import React from 'react'
import Requriment from './KycComponents/Requriment';
import HeadingDesc from './KycComponents/HeadingDesc';
import LoginAndSign from '../button/LoginAndSign';
import file from '../../assets/file.png';


function Identity() {
    return (
        <section className="">
            <div className="flex justify-center items-center my-10">
                <div className="rounded-lg shadow bg-[#1B1B1B] w-[550px]   h-[40rem]">
                    <div className="p-10 space-y-2 md:space-y-2 sm:p-8">
                        <div className="px-10 my-10">
                            <HeadingDesc
                                heading="Identity Verification"
                                desc="You will be guided to finish the following steps:"
                            />
                            <div className='my-10 mb-[14rem]'>
                                <h1 className="text-base font-semibold leading-8 tracking-tight md:text-lg text-white">Requirements</h1>
                                <Requriment image={file} text="Passport" />
                                <Requriment image={file} text="Government-issued ID or Driver License" />
                            </div>
                            <LoginAndSign Text="Continue" />
                        </div>
                    </div>
                </div>
            </div>
        </section >
    )
}

export default Identity