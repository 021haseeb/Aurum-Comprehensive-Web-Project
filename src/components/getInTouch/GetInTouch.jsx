import React from 'react';
import GetInTouchCup from "../../assets/GetInTouchCup.png";
import BgGetInTouch from "../../assets/BgGetInTouch.svg";
import './style.css';

function GetInTouch() {
    return (

        <div className='bgImg h-[420px] mt-20 sm:my-0 pb-10 sm:mb-0 lg:mt-48 2xl:mt-48 '
            style={{ 
                backgroundImage: `url(${BgGetInTouch})`, 
                backgroundSize: 'cover', 
                backgroundPosition: 'center' 
            }}>
            <div className='sm:flex justify-between text-center'>
                <div className='relative sm:w-[50%] flex justify-center items-center'>
                    <img src={GetInTouchCup} alt="Placeholder" className='z-10 relative lg:-mt-32' />
                </div>
                <div className='sm:w-[50%] flex justify-center items-center'>
                    <div className='flex-col justify-center text-center lg:items-start px-2'>
                        <h1 className='text-white text-[40px] sm:text-[55px] font-semibold'>Subscription</h1>
                        <h1 className='text-white text-3xl sm:text-[38px] pb-7 capitalize'>NewsLetter & more Updates</h1>
                        <div className="mx-2.5 sm:ml-0 xl:w-[550px] ">
                            <form className="items-start">
                                <div className="relative mb-5 flex items-center w-full ">
                                    <input
                                        type="email"
                                        id="email"
                                        className="shadow-lg bg-[#2A2A2A] text-white text-md lg:text-lg font-medium rounded-full w-full p-3.5 "
                                        placeholder="Email Address"
                                        required
                                    />
                                    <button
                                        type="submit"
                                        className="absolute capitalize right-2 bg-[#FEBA12] hover:bg-[#fab200] font-semibold rounded-full text-[#262626] text-base px-5 lg:px-[64px] py-2 text-center "
                                    >
                                        subscribe
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default GetInTouch;
