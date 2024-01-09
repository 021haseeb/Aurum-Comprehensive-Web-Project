import React from 'react'

function HTD({ heading, title, description }) {
    return (
        <div className="lg:flex-col lg:justify-start lg:items-center">
            <h1 className="text-[#FEBA00] lg:text-[60px] text-[40px] font-bold uppercase">
                {heading}
            </h1>
            <h1 className=" lg:text-[55px] text-[40px] text-[#FFFFFF] font-semibold lg:w-[20rem] uppercase">{title}</h1>
            <p className="text-[#FFFFFF]  text-base font-normal leading-relaxed lg:text-[20px]">{description}</p>
        </div>
    );
}

export default HTD;