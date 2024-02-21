import React from 'react'
import CancelAndCountinue from './CancelAndCountinue';

function DepositModel({ visible, onClose }) {

    if (!visible) return null;
    const handleOnClose = () => { onClose() }

    return (
        <div className="mx-1 fixed inset-0 text-white bg-black bg-opacity-30 backdrop-blur-sm z-50 flex justify-center items-center ">
            <div
                className={`rounded-xl modal inset-0 z-10 flex 
            flex-col items-center justify-center  
            shadow-lg  transform transition-all bg-[#272727] `} >
                <div className="w-full  transition-all transform sm:max-w-2xl">
                    <div className="modal-box rounded-md flex flex-col justify-center items-center">
                        <button
                            className="bg-[#444444] p-1 w-8 font-bold rounded-full absolute right-4 top-4"
                            onClick={handleOnClose}> ✕  </button>

                        <div className="w-full p-5 md:p-10 mt-10 md:mt-5 flex-col justify-center items-center">
                            <h1 className="text-white text-xl md:text-3xl font-semibold mb-3">
                                Looking to top off your <span className="text-yellow-500"> Aurum Pay ?</span>
                            </h1>
                            <h1 className='text-xl my-5 font-semibold'>It’s easy!</h1>
                            <div className='ps-3 text-sm md:text-base'>
                                <p className='my-3'>
                                    For local transfers within the Kingdom of Bahrain, please transfer the desired amount to IBAN
                                    <span className='text-yellow-500 font-semibold'> BH69ALSA00255866100100 </span>
                                    and email a copy of your transaction receipt along with your Referral code to
                                    <a className='text-yellow-500 font-semibold' href="mailto:info@aurummt.com" > info@aurummt.com </a>
                                </p>
                                <p className='my-3'>
                                    For international transfers, please refer to the email we have sent you,
                                    where you will find the necessary details for making the payment.
                                </p>
                                <p className='font-mono text-red-500'>Please note, processing may take 3-5 business days. </p>
                                <p className='my-3'>A confirmation email will be sent to both parties once the transfer has been completed.</p>
                                <p className='my-3 font-mono text-yellow-500'> Once your payment has been verified – your dashboard will reflect your purchase! </p>
                            </div>

                            <CancelAndCountinue onClick={handleOnClose} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DepositModel