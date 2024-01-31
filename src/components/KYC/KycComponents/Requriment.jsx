import React from 'react'

export default function Requriment({ image, text }) {
    return (
        <div className='flex gap-3 mt-3 ml-2 '>
            <img src={image} alt="" className='w-[16px] h-4' />
            <p className="text-xs text-[#797979]">{text}</p>
        </div>
    )
}
