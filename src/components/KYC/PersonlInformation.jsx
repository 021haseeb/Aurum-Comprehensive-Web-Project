import React, { useState } from "react";
import LoginAndSign from '../button/LoginAndSign';
import HeadingDesc from './KycComponents/HeadingDesc'
import ReactFlagsSelect from "react-flags-select";
import { DatePicker } from "antd";

function PersonlInformation() {
    const [selected, setSelected] = useState("");

    // Custom styles for the DatePicker input
    const datePickerStyle = {
        background: 'transparent', // Background color
        border: 'thin solid #FEBA12',
        color: 'white', // Text color
        height: '40px'
    };



    return (
        <section className="">
            <div className="flex justify-center items-center my-10">
                <div className="rounded-lg shadow bg-[#1B1B1B] w-[550px]   h-[40rem]">
                    <div className="p-10 space-y-2 md:space-y-2 sm:p-8">
                        <div className="px-10 my-10">
                            <HeadingDesc
                                heading="Personal Information"
                                desc="Identity Information"
                            />
                            <form className=" my-10 flex flex-col justify-between  gap-10">
                                <div className="">
                                    <ReactFlagsSelect
                                        selected={selected}
                                        onSelect={(code) => setSelected(code)}
                                        searchable
                                        searchPlaceholder="Select Nationality"
                                        className="menu-flags"
                                        style={{ border: '1px solid #FEBA12' }}
                                    />
                                </div>
                                <div className="">
                                    <label htmlFor="text" className="block mb-2 text-sm font-medium text-white">Full Name</label>
                                    <input
                                        type="text"
                                        id="text"
                                        className="bg-transparent border border-yellow-500 text-white text-sm rounded-md  block w-full p-2.5"
                                        placeholder="Enter Full Name"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="dob" className="block mb-2 text-sm font-medium text-white">Date of Birth</label>
                                    <DatePicker
                                        id="dob"
                                        style={datePickerStyle}

                                    />
                                </div>
                            </form>
                            <LoginAndSign Text="Continue" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PersonlInformation;
