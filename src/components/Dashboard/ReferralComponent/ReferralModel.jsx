import React, { useState, useEffect } from "react";
import { RiMedal2Line } from 'react-icons/ri'
import bgModel from "../../../assets/bg-Model.png";
import { useSelector, useDispatch } from "react-redux";
import { getReferrals } from "../../../features/auth/authSlice";

function ReferralModel({ visible, onClose }) {
    const dispatch = useDispatch();
    const [accountRef, setAccountRef] = useState([]);
    const [refCount, setRefCount] = useState(0);

    const { users, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.auth);

    useEffect(() => {
        if (isSuccess && users) {
            setAccountRef(users.referrals)
            setRefCount(users.totalReferralsCount)
        }
    }, [dispatch, users, isLoading, isError, isSuccess, message])

    if (!visible) return null;

    const handleOnClose = () => { onClose() }

    console.log(users, isLoading, isError, isSuccess, message)
    return (
        <>
            <div onClick={handleOnClose} className='text-white fixed inset-0 bg-black bg-opacity-30 
        backdrop-blur-sm z-10 flex justify-center items-center' >
            </div>
            <dialog
                id="my_modal_3"
                className={`rounded-xl modal inset-0 z-10 flex 
                    flex-col items-center justify-center  
                    shadow-lg  transform transition-all bg-[#272727] 
                    sm:justify-start 
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 -translate-y-4 sm:translate-y-0"
                        } 
                    transition-all duration-300  
                    top-[20%] left-[3%] md:top-[25%] md:left-[12%] lg:top-[10%] lg:left-[26%]  2xl:left-[35%] 2xl:top-[12%]
                    `}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-headline"

            >
                <div className="w-full  transition-all transform sm:max-w-2xl">
                    <div className="modal-box rounded-md flex flex-col justify-center items-center">
                        <form method="dialog">
                        </form>
                        <div
                            className={`w-[25rem] md:w-[35rem] h-[12rem] md:h-[15rem] 2xl:h-[17rem] rounded-xl  flex justify-center items-center`}
                            style={{
                                backgroundImage: `url(${bgModel})`,
                                backgroundSize: "100% ",
                                backgroundRepeat: "no-repeat",
                                backgroundPosition: "cover",
                            }}
                        >
                            <div className="w-full px-9 mt-2 flex-col ">
                                <h1 className="text-white text-3xl font-semibold mb-3">
                                    Ranking List
                                </h1>
                                <h1 className="text-white text-lg ">
                                    Over All Ranking on Investment.
                                </h1>
                            </div>
                        </div>
                        <div className="bg-[#1b1b1b] my-5 h-[25rem] md:h-[25rem] 2xl:h-[30rem] w-[90%] -mt-10 rounded-md overflow-y-scroll scrollbar-hide">
                            <ol className="m-5 divide-y divide-gray-700 text-white font-mono">
                                {accountRef?.map((item, index) => (
                                    <li key={index} className="py-1">
                                        <div className="flex items-center space-x-4 ">
                                            <div className="flex-shrink-0">
                                                <RiMedal2Line className="w-6 h-6" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p>ID {item.email}</p>
                                            </div>
                                            <div>{item?.totalInvestment ?? 0}</div>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </dialog>
        </>
    )
}

export default ReferralModel