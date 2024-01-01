import React from 'react'

export default function ProductCount({ Image, Text, Count }) {
    return (

        <div className=" flex-col justify-start items-center inline-flex">
            {/* Your content goes here */}
            <img src={Image} alt="Description" className="h-[44.80px] md:h-[58.80px] lg:h-[65px]" />
            <p className="text-center text-white lg:text-[21px] md:text-[17px] text-[14px] font-normal capitalize leading-relaxed tracking-wide">{Text}</p>
            <h1 className=" text-center text-white lg:text-[40px] md:text-[32px] text-[28px] font-bold ">{Count}</h1>
        </div>

    )
}
