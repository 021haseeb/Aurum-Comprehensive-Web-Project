import React from "react";


function AurumPayModel({ visible, onClose, submitOrderwithAurumPay }) {

    if (!visible) return null;

    const handleOnClose = () => { onClose() }


    return (
        <div className="fixed inset-0 text-white bg-black bg-opacity-30 backdrop-blur-sm z-50 flex justify-center items-center ">
            <div
                id="my_modal_3"
                className={`rounded-xl modal inset-0 z-10 flex 
                    flex-col items-center justify-center  
                    shadow-lg  transform transition-all bg-[#272727] `}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-headline">
                <div className="w-full  transition-all transform sm:max-w-2xl">
                    <div className="modal-box rounded-md flex flex-col justify-center items-center">
                        <form method="dialog">
                            <button
                                className="bg-[#444444] p-1 w-8 font-bold rounded-full absolute right-4 top-4"
                                onClick={handleOnClose}
                            >
                                ✕
                            </button>
                        </form>

                        <div className="w-full p-10 mt-2 flex-col justify-center items-center">
                            <h1 className="text-white text-3xl font-semibold mb-3">
                                Prefer using <span className="text-yellow-500"> AurumPay?</span>
                            </h1>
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
                                <button
                                    type="button"
                                    className="w-full  font-semibold capitalize text-[#262626] bg-[#FEBA12]  rounded-lg text-sm px-5 py-2 text-center hover:scale-105 duration-300 "
                                    onClick={submitOrderwithAurumPay} >
                                    Continue
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AurumPayModel