import React from 'react'

export default function HTD({ heading, title, description }) {
    return (
        <div>
            <h1 className='text-[30px] text-[#FEBA00] font-bold leading-[3rem] xl:leading-[4.2rem] uppercase '>{heading}</h1>
            <h2 className='text-[35px] leading-10 md:leading-[35px] lg:leading-[40px] xl:leading-[50px] xl:text-[40px] 2xl:text-[50px] text-white font-semibold'>{title}</h2>
            <p className=' text-white xl:text-lg 2xl:text-xl font-light  leading-[30px] py-2 lg:py-0 xl:py-2 '>{description}</p>
        </div>
    )
}
