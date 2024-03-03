import React from "react";
import { useState } from "react";
import { useEffect } from "react";

function AurumPayModel({ visible, onClose, submitOrderwithAurumPay ,bill }) {
    const [currentBill,setCurrentBill]=useState(bill)
    const [currentBalance,setCurrentBalace]=useState( JSON.parse(localStorage.getItem("user"))?.estimatedBalance)
    useEffect(()=>{

        setCurrentBill(bill)
        setCurrentBalace( JSON.parse(localStorage.getItem("user"))?.estimatedBalance)

    },[bill])
    const handleOnClose = () => { onClose() }


    if (!visible) return null;

    


    return (
        <div className="fixed inset-0 text-white bg-black bg-opacity-30 backdrop-blur-sm z-50 flex justify-center items-center ">
            <div
                className={`rounded-xl modal inset-0 z-10 flex 
                    flex-col items-center justify-center  
                    shadow-lg  transform transition-all bg-[#272727] `} >
                <div className="w-full  transition-all transform sm:max-w-2xl">
                    <div className="modal-box rounded-md flex flex-col justify-center items-center">
                        <button
                            className="bg-[#444444] p-1 w-8 font-bold rounded-full absolute right-4 top-4"
                            onClick={handleOnClose}> ✕  </button>

                        <div className="w-full p-10 mt-2 flex-col justify-center items-center">
                            <h1 className="text-white text-3xl font-semibold mb-3">
                                Prefer using <span className="text-yellow-500"> AurumPay?</span>
                            </h1>

                            <div className="flex flex-col justify-center items-center gap-2 my-8">
                                <p className="flex justify-between  w-[70%]">
                                    <h1 className="text-lg ">Product Price</h1>
                                    <h1 className="text-xl  text-yellow-500">{currentBill}</h1>
                                </p>
                                <p className="flex justify-between  w-[70%]">
                                    <h1 className="text-lg ">Aurum Balance</h1>
                                    <h1 className="text-xl  ">{currentBalance}</h1>
                                </p>
                                <hr className="border-[0.2px] border-yellow-500 w-[70%] " />
                                <p className="flex justify-between  w-[70%]">
                                    <h1 className="text-lg ">Remaining Balance</h1>
                                    <h1 className="text-xl font-semibold  text-red-500 ">{currentBalance-currentBill}</h1>
                                </p>

                            </div>


                            <h1 className="text-white text-lg ">
                                <ol className="ps-8 text-sm">
                                    <li className="list-decimal">
                                        You can use the credit in your wallet for the purchase of this item.
                                    </li>
                                    <li className="list-decimal">
                                        Your credit deduction will be reflected in the next 24 hours in your wallet.
                                    </li>
                                    <li className="list-decimal">
                                        Your purchase will be refelcted shortly in your dashboard.
                                    </li>
                                </ol>

                            </h1>
                            <div className="flex justify-between w-full gap-5 mt-5">
                               { currentBalance-currentBill >0? <button
                                    type="button"
                                    className="w-full  font-semibold capitalize text-[#262626] bg-[#FEBA12]  rounded-lg text-sm px-5 py-2 text-center hover:scale-105 duration-300 "
                                    onClick={submitOrderwithAurumPay} >
                                    Continue
                                </button>:<button>You can't buy</button>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AurumPayModel