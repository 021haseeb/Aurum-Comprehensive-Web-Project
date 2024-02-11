import React from 'react'

function KycSelector({ Label }) {
    return (
        <div>
            <label for="countries" className="block mb-2 text-sm font-medium text-white">{Label}</label>
            <select id="countries" className="bg-transparent  text-[#797979] border-2 border-[#262626] text-sm  rounded-md block w-full p-2.5 placeholder:text-[#4e4e4e]">
                <option value="US">Select</option>
                <option value="US">Utility Bill</option>
                <option value="CA">CPR / CNIC Card.</option>
                <option value="FR">Driving license</option>
                <option value="DE">Electric Bill</option>
            </select>
        </div>
    )
}

export default KycSelector