import React from 'react'

export default function Requriment({ image, text, width }) {
    return (
        <div className='flex gap-3 mt-3 ml-2 cursor-pointer'>
            <img src={image} alt="" style={{ width: `${width}px`, height: '16px' }} />
            <p className="text-sm text-[#797979]">{text}</p>
        </div>
    )
}
