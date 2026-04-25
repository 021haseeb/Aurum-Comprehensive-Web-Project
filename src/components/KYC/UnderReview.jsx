/* eslint-disable no-unused-vars */
import React from 'react'
import HeadingDesc from './KycComponents/HeadingDesc'
import timmer from '../../assets/timmer.svg'
import LoginAndSign from '../button/LoginAndSign'
import { Link } from 'react-router-dom'

function UnderReview() {
    return (
        <section className="">
            <div className="flex justify-center items-center my-10">
                <div className="rounded-lg  md:w-[550px] flex flex-col justify-center items-center">
                    <div className="px-5 flex flex-col justify-center items-center">
                        <img src={timmer} alt="" className='w-32' />
                        <div className='text-center mt-5'>
                            <HeadingDesc
                                heading="Under Review"
                                desc="You'll receive an email once the review is completed, typically within the next 3-5 business days."
                            />
                        </div>
                    </div>
                    <Link to='/' className='text-yellow-500 underline text-sm text-center mt-10'>
                        Go Back to Home
                    </Link>
                </div>
            </div>

        </section >
    )
}

export default UnderReview