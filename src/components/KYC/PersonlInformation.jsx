import React, { useState } from "react";
import HeadingDesc from './KycComponents/HeadingDesc'
import ReactFlagsSelect from "react-flags-select";
import { DatePicker } from "antd";
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import './KycComponents/Kyc.css'


function PersonlInformation() {
    const [selected, setSelected] = useState("");
    const [Number, setNumber] = useState("Us");

    // Custom styles for the DatePicker input
    const datePickerStyle = {
        background: 'transparent', // Background color
        border: 'thin solid #262626',
        color: 'white', // Text color
        height: '40px'
    };



    return (
        <section className="">
            <div className="flex justify-center items-center">
                <div className="rounded-lg  w-[550px] ">
                    <div className="px-5 py-2">
                        <div className=''>
                            <HeadingDesc
                                heading="Personal Information"
                                desc="Identity Information"
                            />
                            <form className=" my-5 flex flex-col justify-between  gap-5">
                                <div className="">
                                    <ReactFlagsSelect
                                        selected={selected}
                                        onSelect={(code) => setSelected(code)}
                                        searchable
                                        placeholder="Select Nationality"
                                        className="menu-flags"
                                        style={{ border: '1px solid #FEBA12' }}
                                    />
                                </div>
                                <div className="">
                                    <label htmlFor="text" className="block mb-2 text-sm font-medium text-white">Full Name</label>
                                    <input
                                        type="text"
                                        id="text"
                                        className="bg-transparent border border-[#262626] text-white text-sm rounded-md  
                                        block w-full p-2.5 placeholder:text-[#4e4e4e]"
                                        placeholder="Enter Full Name"
                                        required
                                    />
                                </div>
                                <div className="">
                                    <label htmlFor="text" className="block mb-2 text-sm font-medium text-white">Phone Number</label>
                                    <PhoneInput
                                        country={Number}
                                        placeholder="Enter Phone Number"
                                        onChange={(value) => { setNumber(value) }}
                                        inputStyle={{
                                            background: 'rgba(0, 0, 0, 0)',
                                            border: '0.5px solid #262626', // Light gray border
                                            fontFamily: 'Poppins,', // Use Poppins font or your preferred font
                                            fontSize: '16px', // Adjust the font size to your preference
                                            width: '100%', // Make it full width
                                            height: '50px', // Adjust the height as needed
                                            color: 'white'
                                        }}
                                        className="  text-sm placeholder:text-[#4e4e4e] " />
                                </div>
                                <div>
                                    <label htmlFor="dob" className="block mb-2 text-sm font-medium text-white">Date of Birth</label>
                                    <input
                                        type="text"
                                        id="dob"
                                        className="bg-transparent border border-[#262626] placeholder:text-[#4e4e4e] text-sm rounded-md block w-full p-2.5 focus:ring-blue-500 focus:border-blue-500 ps-10 text-white"
                                        placeholder="Select date"
                                        onFocus={(e) => e.target.type = 'date'}
                                        onBlur={(e) => e.target.type = 'text'}
                                    />
                                </div>




                            </form>
                            {/* <LoginAndSign Text="Continue" /> */}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PersonlInformation;
