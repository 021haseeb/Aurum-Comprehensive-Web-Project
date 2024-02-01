import React from 'react'
import HeadingDesc from './KycComponents/HeadingDesc'
import LoginAndSign from '../button/LoginAndSign'
import KycInputField from './KycComponents/KycInputField'

function ProofAddress() {
    return (
        <section className="">
            <div className="flex justify-center items-center my-10">
                <div className="rounded-lg shadow bg-[#1B1B1B] w-[550px]   h-[40rem]">
                    <div className="p-10 space-y-2 md:space-y-2 sm:p-8">
                        <div className="px-10 my-10">
                            <HeadingDesc
                                heading="Proof of Address"
                                desc="Confirm Residential Address"
                            />
                            <form className=" my-12 flex flex-col justify-between gap-12">
                                <KycInputField Label="Residential Address" placeholder="Enter Residential Address" Name="fullname" />
                                <div className='flex justify-between items-center gap-10'>
                                    <KycInputField id="city" Label="City" placeholder="City" Name="city" />
                                    <KycInputField id="ZIP" Label="ZIP / Postal code" placeholder="54000" Name="ZIP" />
                                </div>
                                <KycInputField id="CountryOrRegion" Label="Country / Region" placeholder="Enter Country / Region" Name="CountryOrRegion" />
                                <LoginAndSign Text="Continue" />
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProofAddress