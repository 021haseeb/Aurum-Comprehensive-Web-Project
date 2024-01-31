import React from 'react'

export default function HeadingDesc({ heading, desc, spanText }) {
    return (
        <div> <h1 className="text-2xl font-semibold leading-8 tracking-tight md:text-2xl text-white">
            {heading}
        </h1>
            <p className="text-sm text-[#797979] mt-3">
                {desc}{''} <span className="text-[#FEBA12] text-xs underline"> {spanText} </span>
            </p></div>
    )
}
