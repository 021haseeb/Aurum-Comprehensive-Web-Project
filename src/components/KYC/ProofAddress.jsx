import React from 'react'
import HeadingDesc from './KycComponents/HeadingDesc'

import KycInputField from './KycComponents/KycInputField'
import LoginAndSign from '../button/LoginAndSign'

function ProofAddress() {
    return (
        <section className="">
            <div className="flex justify-center items-center">
                <div className="rounded-lg  w-[550px] ">
                    <div className="px-5 py-2">
                        <div className=''>
                            <HeadingDesc
                                heading="Proof of Address"
                                desc="Confirm Residential Address"
                            />
                            <form className="my-5 flex flex-col justify-between gap-6">
                                <KycInputField Label="Residential Address" placeholder="Enter Residential Address" Name="fullname" />
                                <div className='flex justify-between items-center gap-10'>
                                    <KycInputField id="city" Label="City" placeholder="City" Name="city" />
                                    <KycInputField id="ZIP" Label="ZIP / Postal code" placeholder="54000" Name="ZIP" />
                                </div>
                                <KycInputField id="CountryOrRegion" Label="Country / Region" placeholder="Enter Country / Region" Name="CountryOrRegion" />
                                {/* <LoginAndSign Text="Continue" /> */}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProofAddress