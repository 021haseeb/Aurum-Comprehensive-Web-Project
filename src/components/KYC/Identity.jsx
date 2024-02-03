import React from 'react'
import Requriment from './KycComponents/Requriment';
import HeadingDesc from './KycComponents/HeadingDesc';
import LoginAndSign from '../button/LoginAndSign';
import file from '../../assets/file.png';


function Identity() {
    return (
        <section className="">
            <div className="flex justify-center items-center">
                <div className="rounded-lg  w-[550px] ">
                    <div className="px-5 py-2">
                        <div className=''>
                            <HeadingDesc
                                heading="Identity Verification"
                                desc="You will be guided to finish the following steps:"
                            />
                            <div className='my-10'>
                                <h1 className="text-base font-semibold leading-8 tracking-tight md:text-lg text-white">Requirements</h1>
                                <Requriment image={file} text="Passport" />
                                <Requriment image={file} text="Government-issued ID or Driver License" />
                            </div>
                            {/* <LoginAndSign Text="Continue" /> */}
                        </div>
                    </div>
                </div>
            </div>
        </section >
    )
}

export default Identity