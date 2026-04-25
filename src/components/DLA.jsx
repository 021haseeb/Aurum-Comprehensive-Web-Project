/* eslint-disable no-unused-vars */
import React from 'react';
import { MdOutlineCalendarMonth } from 'react-icons/md';
import { FaUserTie } from 'react-icons/fa';
import img1 from '../assets/blogimg1.jpg';

export default function DLA({date, text, admin}) {
    return (
        <div className="my-2">
        <div className="flex items-center gap-3">
            <div className="w-[60px] h-[60px]">
            <img src={img1} alt="DLA" className='object-cover w-full h-full rounded-lg'  />
            </div>
            <div className="">
                <p className="text-[#FEBA12] text-sm items-center flex gap-1"><MdOutlineCalendarMonth /> {date}</p>
                <p className="text-white text-sm mb-1">{text}</p>
                <p className="text-[#FEBA12] text-sm flex gap-1 items-center"><FaUserTie />{admin}</p>
            </div>
        </div>
    </div>
    )}