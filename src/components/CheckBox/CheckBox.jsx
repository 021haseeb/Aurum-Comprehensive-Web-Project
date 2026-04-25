/* eslint-disable no-unused-vars */
import React from 'react'
function CheckBox({ Text, Img,onChange, value }) {
    return (
        <div className="h-[97px] bg-[#191919] w-[297px] rounded-lg flex justify-between items-center lg:px-5 px-1.5">
            <img src={Img} alt="" className="w-10 h-16 sm:w-auto sm:h-auto" />
            <h1 className="text-white text-2xl text-center ">{Text}</h1>
            <div className=''>
            <input
                id="default-radio-2"
                type="checkbox"
                onChange={onChange}
                value={value}
                checked= {value}
                name="default-radio"
                // className="w-7 h-7 cursor-pointer  border-2 rounded-full border-[#FEBA12] active:bg-[#FEBA12] "
                className="w-7 h-7 cursor-pointer appearance-none border-2 rounded-full 
                border-[#FEBA12] checked:!bg-[#FEBA12] checked:!border-[#FEBA12] hover:!bg-[#FEBA12]"
            />
        </div>
        </div>
    )
}

export default CheckBox