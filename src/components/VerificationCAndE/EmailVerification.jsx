import React, { useEffect, useRef, useState } from 'react'
import './index.css';
import Motp from "../../assets/Motp.png";

function EmailVerification({ emailOtp, setEmailOtp }) {
    // const [emailOtp, setEmailOtp] = useState(new Array(4).fill(''));
    const [activeOTPIndex, setActiveOTPIndex] = useState(0);
    const inputRef = useRef(null);

    const handleOnChange = ({ target }, index) => {
        const { value } = target;
        const newOTP = [...emailOtp]
        console.log(emailOtp)
        newOTP[index] = value.substring(value.length - 1);

        if (!value) {
            setActiveOTPIndex(index - 1)
        }
        else {
            setActiveOTPIndex(index + 1)
        };
        setEmailOtp(newOTP)
    };

    const handleOnKeyDown = (event, index) => {
        const { key } = event;
        if (key === 'Backspace') {
            setActiveOTPIndex(index - 1);
        }
    };

    useEffect(() => {
        inputRef.current?.focus()
    }, [activeOTPIndex]);




    return (
        <div><div className='flex justify-center gap-5 items-center '>
            <p className='text-[#778190] text-lg text-center'>Please Enter the <span className='text-white'> E-mail OTP</span></p>
            <img src={Motp} alt="" className='w-8' />
        </div>
            <div className=" flex justify-center items-center space-x-2 my-5">
                {emailOtp.map((_, index) => {
                    return (
                        <React.Fragment key={index}>
                            <input
                                ref={index === activeOTPIndex ? inputRef : null}
                                type="number"
                                className="Input w-16 h-16 text-lg px-5 bg-transparent
                          border-yellow-500 text-white spin-button-none border-2 rounded outline-none 
                          text-center font-semibold  spin-button-none  focus:border-gray-700
                           focus:text-gray-700  transition" onChange={(e) => handleOnChange(e, index)}
                                value={emailOtp[index]}
                                onKeyDown={(e) => handleOnKeyDown(e, index)}
                            />
                            {index === emailOtp.length - 1 ? null : (
                                <span className="w-2 py-0.5 bg-yellow-400" />
                            )}
                        </React.Fragment>
                    );
                })}
            </div>


        </div>
    )
}

export default EmailVerification