import React from 'react'
import HeadingDesc from './KycComponents/HeadingDesc'
import BarWithButton from './KycComponents/BarWithButton'
import RecognitionImageOrText from './KycComponents/RecognitionImageOrText'
import Face1 from '../../assets/Face1.svg'
import Face2 from '../../assets/Face2.svg'
import Face3 from '../../assets/Face3.svg'
import Face4 from '../../assets/Face4.svg'

function Recogniton() {
    return (
        <section className="">
            <div className="flex justify-center items-center my-10">
                <div className="rounded-lg shadow bg-[#1B1B1B] w-[550px]  h-[40rem] ">
                    <div className="p-10 space-y-2 md:space-y-2 sm:p-8">
                        <div className="px-10 ">
                            <HeadingDesc
                                heading="Facial Recognition"
                                desc="We will now confirm your identity. Face the camera and fellow the 
                                on-screen instruction to begin."
                            />
                            <div className='my-10 '>
                                <div className='flex justify-between'>
                                    <RecognitionImageOrText img={Face1} text="Avoid wearing hats" />
                                    <RecognitionImageOrText img={Face2} text="Avoid wearing glasses" />
                                </div>
                                <div className='flex justify-between mt-10'>
                                    <RecognitionImageOrText img={Face3} text="Avoid using filter" />
                                    <RecognitionImageOrText img={Face4} text="Use enough lighting" />
                                </div>
                                <p className='text-end mt-10'>
                                    <a href='#' className="text-sm  text-yellow-500  ">I have completed this on my phone</a>
                                </p>

                            </div>
                            <BarWithButton />
                        </div>
                    </div>
                </div>
            </div>
        </section >
    )
}

export default Recogniton