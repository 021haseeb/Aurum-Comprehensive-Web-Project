/* eslint-disable no-unused-vars */
import React from 'react'

function TabBar() {
    const categories = [
        "All",
        "Basketball",
        "UFC",
        "F1",
        "Boxing",
        "Golf",
        "Comic",
        "Pokemon Card",
        "American Football",
    ];
    return (
        <div className='lg:h-[67px] bg-[#171717] lg:px-16 2xl:px-32 flex justify-between overflow-x-auto '>
            {
                categories.map((item,index)=>(
                    <p
                    key={index}
                    className={`h-[66px] whitespace-nowrap lg:w-auto px-5 ${
                        index === 0 ? 'bg-[#FEBA12] text-[#262626]' : 'text-white'
                    } flex justify-center items-center text-[18px] font-semibold uppercase hover:bg-[#FEBA12] hover:text-[#262626]`}
                >
                            {item}
                        </p>
                    ))
            }
            
        </div>
    )
}

export default TabBar