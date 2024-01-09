import React from 'react'
import bg_verification from '../assets/bg_verification.png';
import GetInTouch from '../components/getInTouch/GetInTouch';
import Affiliates from '../components/affiliates/Affiliates';
import TextTyper from '../components/texttyper/TextTyper';
import Table from '../components/Table/Table';

export default function Verification() {
    const textToRender = 'Verification'
    return (
        <div>
            <div className="h-[160px] lg:h-[342px] 2xl:h-[420px] flex items-center justify-center"
                style={{
                    backgroundImage: `url(${bg_verification})`,
                    backgroundSize: 'cover', backgroundPosition: 'center'
                }}>
                <h1 className='text-white text-[40px] lg:text-[55px] font-semibold leading-[70.40px]'>
                    <TextTyper text={textToRender} interval={200} Markup={"code"} />
                </h1>
            </div>
            <div className="flex flex-col items-center justify-center lg:mt-[88px] mx-5 lg:mx-[69px]">
                <div className='my-6 lg:my-[45px]'>
                    <span className="text-white text-[25px] lg:text-[40px] font-semibold leading-[51.20px]">Please Enter your </span>
                    <span className="text-yellow-400 text-[25px] lg:text-[40px] font-semibold leading-[51.20px]">Certificate ID</span>
                </div>
                <div className="w-[300px] lg:w-[694px]">
                    <form className="items-start">
                        <div className="relative mb-5 flex items-center w-full ">
                            <input
                                type="email"
                                id="email"
                                className="shadow-lg bg-[#2A2A2A] text-white text-md lg:text-lg font-medium rounded-full w-full p-3.5 "
                                placeholder="Certificate ID"
                                required
                            />
                            <button
                                type="submit"
                                className="absolute right-2 bg-[#FEBA12] hover:bg-[#fab200] font-semibold rounded-full text-[#262626] text-sm px-5 lg:px-[64px] py-2 text-center "
                            >
                                Search
                            </button>
                        </div>
                    </form>
                </div>
                <h1 className="text-white text-[25px] lg:text-[40px] font-semibold leading-[51.20px] my-5 lg:my-[36px]">Verification Details</h1>
                {/* <textarea
                    className="h-[332px] rounded-[15px] border text-white bg-[#0F0F0F] border-yellow-400 w-full mb-10 p-4 focus:border-yellow-400 focus:outline-none"
                    placeholder="Type your text here..."
                /> */}
                <Table />

            </div>

            <GetInTouch />
            <Affiliates />
        </div>

    )
}
