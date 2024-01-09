import React from 'react';

export const  ShopingCartLogin = ({ text, Change, user, Email }) => {
    return (
        <div className="h-[120px] flex flex-col justify-center rounded-xl bg-[#191919]">
            <div className="">
                <div className="flex justify-between px-10 items-center ">
                    <h2 className="text-white flex gap-5 font-semibold text-lg">
                        {text}
                        <span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="19" height="17" viewBox="0 0 19 17" fill="none">
                                <path d="M2 10.1257L7.55556 15.0007L17 2.00073" stroke="#09A510" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                    </h2>

                    <h2 className="text-[#FEBA12] underline text-lg cursor-pointer">{Change}</h2>
                </div>
                <div className="flex justify-between px-10 items-center lg:mt-5">
                    <h2 className="text-white flex gap-5 font-semibold text-lg">{user}</h2>
                    <h2 className="text-white">{Email}</h2>
                </div>
            </div>
        </div>
    );
};

export const ShopingCartAddress = ({ text, Change, desc }) => {
    return (
        <div className="h-[120px] flex flex-col justify-center rounded-xl bg-[#191919]">
            <div className=" ">
                <div className="flex justify-between px-10 items-center ">
                    <h2 className="text-white flex gap-5 font-semibold text-lg">{text}
                        <span><svg xmlns="http://www.w3.org/2000/svg" width="19" height="17" viewBox="0 0 19 17" fill="none">
                            <path d="M2 10.1257L7.55556 15.0007L17 2.00073" stroke="#09A510" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg> </span></h2>

                    <h2 className="text-[#FEBA12] underline text-lg cursor-pointer ">{Change}</h2>
                </div>
                <div className="flex justify-between px-10 items-center lg:mt-5">
                    <h2 className="text-white">{desc}</h2>
                </div>
            </div>
        </div>
    );
};

 