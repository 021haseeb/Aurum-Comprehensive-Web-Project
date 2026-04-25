/* eslint-disable no-unused-vars */
import React from 'react'
import { MdOutlineCalendarMonth } from 'react-icons/md';
import { FaUserTie } from 'react-icons/fa';

export default function CardBlog({ image, title, heading, description }) {
    return (
        <div className='flex-col items-center hover:cursor-pointer  hover:shadow-amber-400 justify-center w-[310px]  xl:h-[480px] xl:w-[407px] h-[454px] text-white py-6 px-[14px] bg-[#1E1E1E] rounded-lg'>
            <img src={image} alt={title} className='rounded-lg xl:h-[264px] ' />
            <div className="space-y-2 mt-2">
                <p className='text-[#FEBA12] font-semibold text-[20px] h-5 '>{title}</p>
                <h1 className='text-white font-bold text-[20px] leading-[25px]'>{heading}</h1>
                <p className=' text-[#757575] text-[20px] leading-[25px]'>{description}</p>
            </div>
            <div className="flex items-center justify-between text-white mt-5">
                <div className="flex items-center gap-2 text-[#FEBA12] text-sm"><MdOutlineCalendarMonth></MdOutlineCalendarMonth><span>Dec 12, 2023</span></div>
                <div className="flex items-center gap-2 text-[#FEBA12] text-sm"><FaUserTie></FaUserTie><span>Admin</span></div>
            </div>
        </div>
    )
}


