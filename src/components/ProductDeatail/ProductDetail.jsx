/* eslint-disable no-unused-vars */
import React from 'react';
import backgroundimage from '../../assets/Rectangle42199.svg';
import Amenteis from '../amenties/Amenteis';


export default function ProductDetail() {
    return (
        <>
        <div className='md:h-[475px] h-[770px] 2xl:h-[40rem]  flex items-center relative  2xl:-mt-[15rem] lg:-mt-[12rem]  w-full pt-12 md:pt-0' 
        style={{ backgroundImage: `url(${backgroundimage})`, backgroundSize: 'cover', backgroundPosition: 'center',width: '100vw'  }}>
            <Amenteis/>
        </div>
        </>
    );
}
