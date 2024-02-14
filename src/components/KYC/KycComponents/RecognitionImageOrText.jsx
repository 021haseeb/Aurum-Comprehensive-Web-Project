import React from 'react'

function RecognitionImageOrText({ img, text }) {
    return (
        <div className='flex flex-col justify-center items-center'>
            <img src={img} alt="" className='bg-white rounded-full w-20 h-20' />
            <p className="text-xs md:text-sm mt-3 text-[#797979]">{text}</p>
        </div>
    )
}

export default RecognitionImageOrText