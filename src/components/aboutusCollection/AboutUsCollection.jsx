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
                        description="At Aurum Memorabilia, our mission is to celebrate and preserve the timeless allure of historic treasures. We curate a distinguished collection of authentic memorabilia, providing enthusiasts with a tangible connection to iconic moments from the realms of sports, entertainment, and history. With unwavering dedication, we strive to create an immersive experience where ownership becomes a cherished journey, intertwining the past with the present and passing on legacies to future generations.

                        ...
                        "
                        // buttonText="Read More"
                        // buttonText1="Read less"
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
                        description="Our vision at Aurum Memorabilia is to be the beacon of excellence in curating and offering historic artifacts that captivate hearts and stand as tangible testaments to unforgettable moments. We aim to foster a community of passionate enthusiasts who share a deep appreciation for heritage, relishing the privilege of owning a piece of history. Through innovation, authenticity, and personalized service, we envision becoming a globally recognized destination for cherished memorabilia, where each artifact we present holds a profound significance and sparks wonder in the hearts of all who behold them.

                        "
                        // buttonText="Read More"
                        // buttonText1="Read less"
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
                        description="At Aurum Memorabilia, our goal is to become the leading platform for accessing and experiencing digital assets backed by a diverse range of memorabilia from various fields. We are committed to providing a secure and user-friendly environment that fosters trust, innovation, and growth. We strive to expand our collection of physical assets by collaborating with renowned experts and curating a wide variety of captivating memorabilia offerings. By continuously adding new and exciting digital assets to our platform, we aim to cater to the evolving interests and preferences of our global community of collectors and enthusiasts. With a strong emphasis on transparency, integrity, and cutting-edge technology, our mission is to empower individuals to partake in rewarding and enriching experiences while embracing the pride of owning a piece of history. We envision a future where Aurum Memorabilia serves as a trusted gateway to the world of cherished memorabilia, allowing people to engage, connect, and celebrate their shared passions"
                        // buttonText="Read More"
                        // buttonText1="Read less"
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
