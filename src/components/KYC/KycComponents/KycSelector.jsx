import React from 'react'

function KycSelector({ Label ,name ,OnChange }) {
    return (
        <div>
            <label for="countries" className="block mb-2 text-sm font-medium text-white">{Label}</label>
            <select name={name} onChange={OnChange} id="countries" className="bg-transparent  text-[#797979] border-2 border-[#262626] text-sm  rounded-md block w-full p-2.5 placeholder:text-[#4e4e4e]">
                <option  >Select</option>
                <option value="Utility Bill">Utility Bill</option>
                <option value="CPR / CNIC Card">CPR / CNIC Card</option>
                <option value="Driving license">Driving license</option>
                <option value="Electric Bill">Electric Bill</option>
            </select>
        </div>
    )
}

export default KycSelector