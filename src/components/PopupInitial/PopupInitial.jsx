import React, { useState } from 'react';
import { toast } from 'react-toastify';

function PopupInitial({ setIsPopupVisible }) {
    const [subcriptionEmail, setSubcriptionEmail] = useState("")
    const handleSubscription = (e) => {
        e.preventDefault();
        if (subcriptionEmail) {
            toast.success("Thanks For Your Subscription", {
                onClose: () => {
                    setSubcriptionEmail("")
                    setIsPopupVisible(false)
                }
            });
        } else {
            toast.error("Email is Required", {
                onClose: () => setSubcriptionEmail("")
            });
        }
    }
    return (
        <div className="flex items-center justify-center  lg:mx-0">
            <div className='flex-col justify-center text-center lg:items-start  w-full lg:w-auto'>
                <h1 className='text-white text-4xl lg:text-[50px] mt-3 font-semibold'>Subscription</h1>
                <h1 className='text-white lg:text-xl text-lg py-5 capitalize'>Newsletter & more Updates</h1>
                <div className="xl:w-[550px] ">
                    <form className="items-start">
                        <div className="relative mb-5 flex items-center w-full ">
                            <input
                                type="email"
                                id="email"
                                className="shadow-lg bg-[#2A2A2A] text-white text-sm lg:text-lg font-medium rounded-full w-full p-3.5 "
                                placeholder="Email Address"
                                value={subcriptionEmail}
                                required
                                onChange={(e) => setSubcriptionEmail(e.target.value)}
                            />
                            <button
                                onClick={handleSubscription}
                                type="submit"
                                className="absolute capitalize right-2 bg-[#FEBA12] hover:bg-[#fab200] font-semibold rounded-full text-[#262626] text-sm md:text-base px-4 md:px-5 lg:px-[64px] py-2 text-center "
                            >
                                Subscribe
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default PopupInitial


