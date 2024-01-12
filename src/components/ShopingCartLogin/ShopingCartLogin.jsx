import React from 'react';

export const  ShopingCartLogin = ({ text, Change, user, Email }) => {
    return (
        <div className=" lg:h-[120px] h-28 flex px-4 lg:px-10 flex-col justify-center rounded-xl bg-[#191919]">
            <div className="">
                <div className="flex justify-between  items-center ">
                    <h2 className="text-white flex items-center gap-2 lg:gap-5 font-semibold text-[15px] lg:text-lg">
                        {text}
                        <span>
                            <svg xmlns="http://www.w3.org/2000/svg"className="w-[15px] h-[13px] lg:w-[19px] lg:h-[17px]" viewBox="0 0 19 17" fill="none">
                                <path d="M2 10.1257L7.55556 15.0007L17 2.00073" stroke="#09A510" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                    </h2>

                    <h2 className="text-[#FEBA12] underline text-base lg:text-lg cursor-pointer">{Change}</h2>
                </div>
                <div className="flex justify-between  items-center mt-3 lg:mt-5">
                    <h2 className="text-white flex lg:gap-5 font-semibold text-[15px] whitespace-normal lg:text-lg">{user}</h2>
                    <h2 className="text-white lg:text-lg text-[13px]">{Email}</h2>
                </div>
            </div>
        </div>
    );
};

export const ShopingCartAddress = ({ text, Change, desc }) => {
    return (
        <div className="lg:h-[120px] h-28 flex px-4 lg:px-10  flex-col justify-center rounded-xl bg-[#191919] mt-3">
            <div className=" ">
                <div className="flex justify-between items-center ">
                <h2 className="text-white flex items-center gap-2 lg:gap-5 font-semibold text-[15px] lg:text-lg">
                        {text}
                        <span>
                            <svg xmlns="http://www.w3.org/2000/svg"className="w-[15px] h-[13px] lg:w-[19px] lg:h-[17px]" viewBox="0 0 19 17" fill="none">
                                <path d="M2 10.1257L7.55556 15.0007L17 2.00073" stroke="#09A510" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                    </h2>
                    <h2 className="text-[#FEBA12] underline text-base lg:text-lg cursor-pointer">{Change}</h2>
                </div>
                <div className="flex justify-between  items-center pt-3 lg:pt-0 lg:mt-5">
                    <h2 className="text-white lg:text-lg text-[14px]">{desc}</h2>
                </div>
            </div>
        </div>
    );
};

 