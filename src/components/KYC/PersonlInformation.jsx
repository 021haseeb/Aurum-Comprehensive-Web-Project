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
                                        className="bg-transparent border border-[#262626] text-white text-sm rounded-md  block w-full p-2.5"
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
                            {/* <LoginAndSign Text="Continue" /> */}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default PersonlInformation;
