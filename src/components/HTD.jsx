import React from 'react'

export default function HTD({ heading, title, description }) {
    return (
        <div>
            <h1 className='text-yellow-500 text-6xl font-bold uppercase leading-[76.80px]'>{heading}</h1>
            <h2 className=' text-white text-2xl lg:text-[30px] 2xl:text-[40px] font-semibold uppercase lg:leading-[50px]'>{title}</h2>
            <p className=' text-white lg:text-lg 2xl:text-xl font-light  leading-[30px] py-2'>{description}</p>
        </div>
    )
}
