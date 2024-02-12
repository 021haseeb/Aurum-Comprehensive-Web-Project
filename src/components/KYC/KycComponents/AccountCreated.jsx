import React from 'react';

export function CVU({ img, heading, detail, VideoIcon, ComingSoon, vediotext }) {
    return (
        <div className='flex items-start gap-5'>
            <img src={img} alt="" className='w-5 h-5 mt-2' />
            <div className=''>
                <h1 className='text-md  text-white'>{heading}</h1>
                <p className="text-sm text-[#797979]">{detail}</p>
                <div className='flex justify-start items-center gap-2'>
                    <img src={VideoIcon} alt="" className='w-3 h-3 mt-1 rounded-full ' />
                    <a href='/'>
                        <p className="text-xs mt-1 text-[#797979] underline">{vediotext} {''}<span className='text-[#FEBA12] text-xs underline-none'> {ComingSoon} </span></p>
                    </a>
                </div>
            </div>
        </div>
    );
}

export function Created({ img, heading, detail }) {
    return (
        <div className='flex items-start gap-5'>
            <img src={img} alt="" className='w-5 h-5 mt-2' />
            <div className=''>
                <h1 className='text-md  text-white'>{heading}</h1>
                <p className="text-sm text-[#797979]">{detail}</p>
            </div>
        </div>
    );
}
