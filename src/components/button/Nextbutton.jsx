import React from 'react'
import { Link } from 'react-router-dom'

function Nextbutton({ pageLink }) {
    return (
        <div className='w-full'>
            <Link to={pageLink}>
                <button
                    type="button"
                    className="w-full  font-semibold capitalize text-[#262626] bg-[#FEBA12]  rounded-lg text-sm px-5 py-2 text-center hover:scale-105 duration-300 "
                >
                    Continue
                </button>
            </Link>
        </div>
    )
}

export default Nextbutton