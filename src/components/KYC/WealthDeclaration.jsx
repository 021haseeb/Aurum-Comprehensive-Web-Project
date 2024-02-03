import React from 'react'
import HeadingDesc from './KycComponents/HeadingDesc'
import KycSelector from './KycComponents/KycSelector'
// import Requriment from './KycComponents/Requriment'
import LoginAndSign from '../button/LoginAndSign'

function WealthDeclaration() {
    return (
        <section className="">
            <div className="flex justify-center items-center">
                <div className="rounded-lg  w-[550px] h-[28rem] overflow-y-scroll scrollbar-hide">
                    <div className="px-5 py-2">
                        <div className=''>
                            <HeadingDesc
                                heading="Proof of Address"
                                desc="Proof of Residential Address"
                            />
                            <form className="my-5 flex flex-col justify-between gap-5">
                                <KycSelector Label="Source of Income" />
                                <KycSelector Label="Monthly Income" />
                                <KycSelector Label="Source of Crypte" />
                                <KycSelector Label="You use Aurum for" />
                                <KycSelector Label="Expected monthly trading volume" />
                                <KycSelector Label="Occupation" />

                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default WealthDeclaration