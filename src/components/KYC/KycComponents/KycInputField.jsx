import React from 'react'

function KycInputField({ id, Label, Name, placeholder }) {
    return (
        <div className="">
            <label htmlFor="text" className="block mb-2 text-sm font-medium text-white">{Label}</label>
            <input
                type="text"
                id={id}
                name={Name}
                className="bg-transparent  text-white text-sm border-2 border-[#262626] rounded-md block w-full p-2.5"
                placeholder={placeholder}
                required
            />
        </div>
    )
}

export default KycInputField