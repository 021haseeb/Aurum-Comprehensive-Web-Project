import React from 'react'
// import { Link } from 'react-router-dom'

function LoginAndSign({ Text }) {
    return (
        <div className='pt-1' >

            <button
                type="submit"
                className="w-full  font-semibold capitalize text-[#262626] bg-[#FEBA12]  rounded-lg text-sm px-5 py-2.5 text-center hover:scale-105 duration-300 ">
                {Text}
            </button>


        </div>
    )
}

export default LoginAndSign