import React from 'react'

function AssetsButton({ text, onClick }) {
    return (
        <div className='bg-[#474747] hover:cursor-pointer hover:shadow-sm
         hover:shadow-yellow-500  px-3 py-2 rounded-md' onClick={onClick}>{text}</div>
    )
}

export default AssetsButton