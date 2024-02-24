import React, { useEffect } from 'react'
import CancelAndCountinue from './CancelAndCountinue';
import { useSelector, useDispatch } from "react-redux";
import { reset, transferRequest } from "../../../features/account/accountSlice";
import { toast } from 'react-toastify';

function TransferModel({ visible, onClose }) {
    const dispatch = useDispatch();

    const { account, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.account
    );


    const handleOnClose = () => { onClose() }
    // 
    useEffect(() => {
        if (isError) {
            toast.error(message);
            dispatch(reset());
            handleOnClose()
        }

        if (isSuccess && account.message) {
            toast.success(account.message);
            dispatch(reset());
            handleOnClose()
        }
    }, [dispatch, isError, isSuccess, message]);

    // 


    const handleGetData = (e) => {
        e.preventDefault();

        const userData = {
            accountNumber: "65c9f7ec4a869cd0d3326252",
        }
        dispatch(transferRequest(userData));
    }



    if (!visible) return null;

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
                            <h1 className="text-white text-2xl md:text-3xl font-semibold mb-3">
                                Transferring<span className="text-yellow-500"> Credit ?</span>
                            </h1>
                            <div className='text-sm md:text-base'>
                                <h1 className='text-xl my-5 font-semibold'>No problem!</h1>
                                <p className='my-3'>Please email <a className='text-yellow-500 font-semibold'
                                    href="mailto:accounts@aurummt.com" > accounts@aurummt.com </a>
                                    with the following information:</p>
                                <ul className="ps-8 text-sm">
                                    <li className="list-disc text-md ">Your Referral Code.</li>
                                    <li className="list-disc text-md ">Referral Code of Receiving Party.</li>
                                    <li className="list-disc text-md ">Credit Amount you wish to transfer.</li>
                                </ul>

                                <p className=' text-yellow-500 my-3'>Please note, processing may take 3-5 business days. </p>
                                <p className='my-3'>A confirmation email will be sent to both parties once the transfer has been completed.</p>
                            </div>

                            <CancelAndCountinue onClick={handleOnClose} onClickAPI={handleGetData} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TransferModel