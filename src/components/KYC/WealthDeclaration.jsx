import React from 'react'
import HeadingDesc from './KycComponents/HeadingDesc'
import KycSelector from './KycComponents/KycSelector'
// import Requriment from './KycComponents/Requriment'
import LoginAndSign from '../button/LoginAndSign'

function WealthDeclaration() {
    return (
        <section className="">
            <div className="flex justify-center items-center my-10">
                <div className="rounded-lg shadow bg-[#1B1B1B] w-[550px]  h-[40rem] overflow-y-scroll scrollbar-hide">
                    <div className="p-10 space-y-2 md:space-y-2 sm:p-8">
                        <div className="px-10 my-5">
                            <HeadingDesc
                                heading="Proof of Address"
                                desc="Proof of Residential Address"
                            />
                            <form className="my-5 flex flex-col justify-between gap-6">
                                <KycSelector Label="Source of Income" />
                                <KycSelector Label="Monthly Income" />
                                <KycSelector Label="Source of Crypte" />
                                <KycSelector Label="You use Aurum for" />
                                <KycSelector Label="Expected monthly trading volume" />
                                <KycSelector Label="Occupation" />
                                <LoginAndSign Text="Continue" />
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WealthDeclaration