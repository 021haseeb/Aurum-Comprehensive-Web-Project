import React from 'react'

function KycSelector({Label}) {
    return (
        <div>
            <label for="countries" className="block mb-2 text-sm font-medium text-white">{Label}</label>
            <select id="countries" className="bg-transparent  text-[#797979] text-sm border border-yellow-500 rounded-md block w-full p-2.5">
                <option value="US">Select</option>
                <option value="US">PassPort</option>
                <option value="CA">Student ID</option>
                <option value="FR">Face ID</option>
                <option value="DE">CNIC Card</option>
            </select>
        </div>
    )
}

export default KycSelector