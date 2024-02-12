import React from 'react'

function CountinueAndBack({ text, NextFormStep }) {
  return (
    <div className=''>
      <button
        onClick={NextFormStep}
        type="button"
        className="w-full  font-semibold capitalize text-[#262626] bg-[#FEBA12]  rounded-lg text-sm px-5 py-2 text-center hover:scale-105 duration-300 ">
        {text}
      </button>
    </div>
  )
}

export default CountinueAndBack
