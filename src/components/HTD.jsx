import React from 'react'

export default function HTD({ heading, title, description }) {
    return (
        <div>
            <h1 className='text-yellow-500 text-6xl font-bold uppercase leading-[76.80px]'>{heading}</h1>
            <h2 className=' text-white text-[55px] font-semibold uppercase leading-[70.40px]'>{title}</h2>
            <p className=' text-white text-xl font-normal leading-[30px]'>{description}</p>
        </div>
    )
}
