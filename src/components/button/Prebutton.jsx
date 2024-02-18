import React from 'react'

function Prebutton({ text, onClick }) {
    return (

        <button
            // onClick={PrevFormStep}
            type="button"
            className="w-full  font-semibold capitalize  border-2 border-[#414040] text-[#535353] hover:text-red-500  rounded-lg text-sm px-5 py-2 text-center hover:scale-105 duration-300 "
            onClick={onClick}>
            {text}
        </button>

    )
}

export default Prebutton