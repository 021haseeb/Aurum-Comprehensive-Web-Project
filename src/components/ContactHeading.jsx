/* eslint-disable no-unused-vars */
import React from 'react';
// import TextTyper from './texttyper/TextTyper';

export default function ContactHeading({ backgroundImage, description,heading }) {
    
    return (
        <div
            className='text-white bg-cover bg-center bg-no-repeat h-[428px] sm:h-[415px] xl:h-[485px] 2xl:h-[845px] flex pt-11 lg:pt-0 lg:justify-center lg:items-center '
            style={{
                backgroundImage: `url(${backgroundImage})`,
                backgroundSize: 'cover ',
                backgroundPosition: 'center',
            }}
        >
            <div data-aos="fade-up" className="text-center lg:-mt-20 2xl:-mt-36">
                <h1 className="text-white text-[35px] md:text-[44px] lg:text-[48px] 2xl:text-[55px] font-bold capitalize leading-[51.20px] lg:leading-[60px] xl:leading-[77px]">
                    {heading}
                    {/* <TextTyper text={heading} interval={200} Markup={"code"}/> */}
                </h1>
                <p className="text-lg 2xl:text-2xl font-normal leading-normal px-[18px] sm:px-[55px] md:px-[155px] lg:px-[245px] xl:px-[333px] pt-1 xl:pt-2">
                    {description}
                </p>
            </div>
        </div>
    );
}
