import React from 'react'
import HeadingDesc from './KycComponents/HeadingDesc'
import timmer from '../../assets/timmer.svg'
import LoginAndSign from '../button/LoginAndSign'

function UnderReview() {
    return (
        <section className="">
            <div className="flex justify-center items-center my-10">
                <div className="rounded-lg shadow bg-[#1B1B1B] w-[550px] h-[40rem] flex flex-col justify-center items-center">

                    <div className="px-10 flex flex-col justify-center items-center">
                        <img src={timmer} alt="" className='' />
                        <div className='text-center mt-5 '>
                            <HeadingDesc
                                heading="Under Review"
                                desc="You will received an email once review is completed."
                            />
                        </div>
                        <div className='w-full mt-[10rem]'>
                            <LoginAndSign Text="Go to Home" />
                        </div>


                    </div>
                </div>
            </div>

        </section >
    )
}

export default UnderReview