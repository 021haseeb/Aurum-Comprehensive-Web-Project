import React from 'react'

function TabBar() {
    return (
        <div className='lg:h-[67px] bg-[#171717] lg:px-16 2xl:px-32 flex justify-between overflow-x-auto '>
            <p className='h-[66px] whitespace-nowrap lg:w-auto px-5 bg-[#FEBA12] text-[#262626] flex justify-center items-center text-[18px] font-semibold uppercase'>All</p>
            <p className='h-[66px] whitespace-nowrap lg:w-auto px-5  text-white flex justify-center items-center text-[18px] font-semibold uppercase hover:bg-[#FEBA12] hover:text-[#262626]'>basketball</p>
            <p className='h-[66px] whitespace-nowrap lg:w-auto px-5  text-white flex justify-center items-center text-[18px] font-semibold uppercase hover:bg-[#FEBA12] hover:text-[#262626]'>UFC</p>
            <p className='h-[66px] whitespace-nowrap lg:w-auto px-5  text-white flex justify-center items-center text-[18px] font-semibold uppercase hover:bg-[#FEBA12] hover:text-[#262626]'>F1</p>
            <p className='h-[66px] whitespace-nowrap lg:w-auto px-5  text-white flex justify-center items-center text-[18px] font-semibold uppercase hover:bg-[#FEBA12] hover:text-[#262626]'>Boxing</p>
            <p className='h-[66px] whitespace-nowrap lg:w-auto px-5  text-white flex justify-center items-center text-[18px] font-semibold uppercase hover:bg-[#FEBA12] hover:text-[#262626]'>Golf</p>
            <p className='h-[66px] whitespace-nowrap lg:w-auto px-5  text-white flex justify-center items-center text-[18px] font-semibold uppercase hover:bg-[#FEBA12] hover:text-[#262626]'>Comic</p>
            <p className='h-[66px] whitespace-nowrap lg:w-auto px-5  text-white flex justify-center items-center text-[18px] font-semibold uppercase hover:bg-[#FEBA12] hover:text-[#262626]'>Pokemon Card</p>
            <p className='h-[66px] whitespace-nowrap lg:w-auto px-5  text-white flex justify-center items-center text-[18px] font-semibold uppercase hover:bg-[#FEBA12] hover:text-[#262626]'>American Football</p>
        </div>
    )
}

export default TabBar