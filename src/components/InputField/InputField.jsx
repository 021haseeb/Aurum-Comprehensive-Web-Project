import React from 'react'

function InputField({ Name }) {
    return (
        <div className="relative z-0 my-2">
            <input
                type="number"
                id="floating_standard"
                className="block py-2.5 px-0 w-full text-sm
                 text-white bg-transparent border-0 border-b-2
                  border-gray-300 appearance-none dark:text-white   
                  focus:outline-none focus:ring-0 focus:border-[#FEBA12] peer" placeholder=" "
                min="0"
                pattern="[0-9]*" />
            <label
                for="floating_standard" className="absolute text-base text-gray-500  
            duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] 
            peer-focus:start-0 peer-focus:text-[#FEBA12]  peer-placeholder-shown:scale-100 
            peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 
            rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">{Name}</label>
        </div>
    )
}

export default InputField