import React, { useState } from "react";
import HeadingDesc from './KycComponents/HeadingDesc'
import ReactFlagsSelect from "react-flags-select";
import { DatePicker } from "antd";
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import './KycComponents/Kyc.css'
import Datepicker from 'flowbite-datepicker/Datepicker';


function PersonlInformation({ kycDetails, setKycDetails }) {
    const [selected, setSelected] = useState(kycDetails.nationality);
    // const [Number, setNumber] = useState(kycDetails.phoneNumber);
    const [Number, setNumber] = useState('us' + kycDetails.phoneNumber);

    const handleChangeNationality = (code) => {
        setSelected(code)
        setKycDetails((prevState) => ({
            ...prevState,
            nationality: code,
        }));
    }
    const handleChangePhoneNumber = (code) => {
        setNumber(code)
        setKycDetails((prevState) => ({
            ...prevState,
            phoneNumber: code,
        }));
    }
    const handleChangeFullName = (event) => {
        // setNumber(code)

        setKycDetails((prevState) => ({
            ...prevState,
            fullName: event.target.value,
        }));
    }
    const handleDateChange = (event) => {
        setKycDetails((prevState) => ({
            ...prevState,
            dateOfBirth: event.target.value,
        }));
    }

    console.log(kycDetails)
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
                <div className="rounded-lg w-[350px] md:w-[550px] ">
                    <div className="px-5 py-2">
                        <div className="">
                            <HeadingDesc
                                heading="Personal Information"
                                desc="Identity Information"
                            />
                            <form className=" my-5 flex flex-col justify-between  gap-5">
                                <div className="">
                                    <ReactFlagsSelect
                                        selected={selected}
                                        onSelect={(code) => handleChangeNationality(code)}
                                        searchable
                                        placeholder="Select Nationality"
                                        className="menu-flags"
                                        style={{ border: '1px solid #FEBA12' }}
                                    />
                                </div>
                                <div className="">
                                    <label htmlFor="text" className="block mb-2 text-sm font-medium text-white">Full Name</label>
                                    <input
                                        onChange={handleChangeFullName}
                                        type="text"
                                        id="text"
                                        className="bg-transparent border border-[#262626] text-white text-sm rounded-md  
                                        block w-full p-2.5 placeholder:text-[#4e4e4e]"
                                        placeholder="Enter Full Name"
                                        required
                                        name="fullName"
                                        value={kycDetails.fullName}
                                    />
                                </div>
                                <div className="">
                                    <label htmlFor="text" className="block mb-2 text-sm font-medium text-white">Phone Number</label>
                                    <PhoneInput
                                        country={Number}
                                        placeholder="Enter Phone Number"
                                        onChange={(value) => handleChangePhoneNumber(value)}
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
                                        onChange={handleDateChange}
                                        value={kycDetails.dateOfBirth}
                                    />
                                </div>
                                <div>

                                    <div className="relative max-w-sm">
                                        <div className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none">
                                            <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M20 4a2 2 0 0 0-2-2h-2V1a1 1 0 0 0-2 0v1h-3V1a1 1 0 0 0-2 0v1H6V1a1 1 0 0 0-2 0v1H2a2 2 0 0 0-2 2v2h20V4ZM0 18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8H0v10Zm5-8h10a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2Z" />
                                            </svg>
                                        </div>
                                        <input datepicker type="text" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full ps-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Select date" />
                                    </div>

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
