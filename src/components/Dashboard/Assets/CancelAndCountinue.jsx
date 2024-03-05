import React from 'react'

function CancelAndCountinue({ onClick, onClickAPI }) {
    return (
        <div className="flex justify-between w-full gap-5 mt-10">
            <button
                type="button"
                className="w-full  font-semibold capitalize text-[#3d3d3d] border border-[#3d3d3d]
                 hover:text-red-500 hover:border hover:border-red-500 rounded-lg text-sm px-5 py-2 text-center hover:scale-105 duration-300 "
                onClick={onClick}
            >
                Cancel
            </button>
            <button
                type="button"
                className="w-full  font-semibold capitalize text-[#262626] bg-[#FEBA12]  rounded-lg text-sm px-5 py-2 text-center hover:scale-105 duration-300 "
                onClick={onClickAPI}
            >
                Continue
            </button>
        </div>
    )
}

export default CancelAndCountinue