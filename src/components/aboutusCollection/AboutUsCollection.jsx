import React from 'react'
import FramedImages from '../framedImages/FramedImages'
import Image1 from '../../assets/img1.png';
import Image2 from '../../assets/img2.png';
import Image3 from '../../assets/img3.png';
import droparrow from '../../assets/droparrow.svg';
import STDBAbout from '../sTDB/STDBAbout';
// import STDB from '../sTDB/STDB';

export default function AboutUsCollection() {
    return (
        <div>
            <div className='mx-5 mb-20 md:mx-0 gap-y-6 mt-5 md:flex md:flex-row-reverse    xl:h-[509.8px] md:my-14 md:gap-x-24 xl:gap-x-14  md:p-8 '>
                
                <div className='md:w-1/2 md:flex md:justify-center md:items-center mb-5'>
                    <STDBAbout
                        title="AURUM"
                        subTitle="OUR MISSION"
                        description="At Aurum Memorabilia, our mission is to celebrate and preserve the timeless allure of historic treasures. We curate a distinguished collection of authentic memorabilia, providing enthusiasts with a tangible connection At Aurum Memorabilia, our mission is to celebrate and preserve the timeless allure of historic treasures. We curate a distinguished collection of authentic memorabilia, providing enthusiasts with a tangible connection"
                        buttonText="Read More"
                        buttonText1="Read less"
                        buttonImage={droparrow} />
                </div>
                <div className='md:w-1/2   md:flex md:justify-center  '>
                    <FramedImages
                        className='p-3 relative'
                        src={Image1}

                    />
                </div>
            </div>
            <div className='mx-5 mb-20 md:mx-0 gap-y-6 mt-5 md:flex    xl:h-[509.8px] md:my-14 md:gap-x-24 xl:gap-x-14  md:p-8'>
                <div className='md:w-1/2 md:flex md:justify-center md:items-center mb-5'>
                    <STDBAbout
                        title="AURUM"
                        subTitle="OUR Vision"
                        description="At Aurum Memorabilia, our mission is to celebrate and preserve the timeless allure of historic treasures. We curate a distinguished collection of authentic memorabilia, providing enthusiasts with a tangible connection At Aurum Memorabilia, our mission is to celebrate and preserve the timeless allure of historic treasures. We curate a distinguished collection of authentic memorabilia, providing enthusiasts with a tangible connection"
                        buttonText="Read More"
                        buttonText1="Read less"
                        buttonImage={droparrow} />
                </div>
                <div className='md:w-1/2 md:flex md:justify-center'>
                    <FramedImages
                        className='p-3 relative'
                        src={Image2}

                    />
                </div>
            </div>
            <div className='mx-5 mb-20 md:mx-0 gap-y-6 mt-5 md:flex md:flex-row-reverse    xl:h-[509.8px] md:my-14 md:gap-x-24 xl:gap-x-14  md:p-8'>
                
                <div className='md:w-1/2 md:flex md:justify-center md:items-center mb-5'>
                    <STDBAbout
                        title="AURUM"
                        subTitle="OUR Goal"
                        description="At Aurum Memorabilia, our mission is to celebrate and preserve the timeless allure of historic treasures. We curate a distinguished collection of authentic memorabilia, providing enthusiasts with a tangible connection At Aurum Memorabilia, our mission is to celebrate and preserve the timeless allure of historic treasures. We curate a distinguished collection of authentic memorabilia, providing enthusiasts with a tangible connection"
                        buttonText="Read More"
                        buttonText1="Read less"
                        buttonImage={droparrow} />
                </div>
                <div className='md:w-1/2  md:flex md:justify-center  '>
                    <FramedImages
                        className='p-3 relative'
                        src={Image3}

                    />
                </div>
                
            </div>
        </div>
    )
}
