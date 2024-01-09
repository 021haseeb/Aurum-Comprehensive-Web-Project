import React from 'react'

function STDB({ title, heading, description }) {
    return (
        <div className="flex-col justify-center items-center">
            <h1 className="text-[30px] text-[#FEBA00] font-bold leading-[3rem] lg:leading-[4.2rem] uppercase ">
                {title}
            </h1>
            <h1 className="text-[40px] leading-10 md:leading-[50px] lg:text-[35px] 2xl:text-[55px] text-white font-semibold lg:font-extrabold flex justify-start items-center  lg:w-full">
            {heading}
            </h1>
            <p className="text-[16px] md:text-[20px] lg:text-[20px] leading-7 text-white py-3 flex justify-end items-center xl:w-[32rem]">
            {description}
            </p>
        </div>
    )
}

export default STDB