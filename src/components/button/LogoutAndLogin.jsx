import React from 'react'
import { Link } from 'react-router-dom'

function LogoutAndLogin({PageLink, text}) {
  return (
    <Link to={PageLink}>
    <button
        className="bg-[#171717] 
        text-[#818181]
        border-2
        font-semibold
        border-[#818181]
        lg:text-lg text-base md:py-2 md:px-3 md:text-sm rounded-3xl lg:h-[40px] 
        lg:w-[110px] h-[40px] w-[110px] md:w-[80px] 
        flex
        justify-center 
        items-center hover:scale-105 duration-300 focus:text-[#FEBA12] focus:border-[#FEBA12]"
    >
        {text}
    </button>
</Link>
  )
}

export default LogoutAndLogin