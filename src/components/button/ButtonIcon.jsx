import React from 'react'

function ButtonIcon({ LoginWith, Img }) {
  return (
    <>
      <button
        className="flex w-full justify-center lg:gap-5 2xl:gap-5 gap-2 bg-white border py-2 xl:w-1/2 rounded-full  items-center lg:text-sm text-xs  hover:scale-105 duration-300 text-[#262626]">
        <img src={Img} alt="lg:w-full" />
        {LoginWith}
      </button>
    </>
  )
}

export default ButtonIcon
