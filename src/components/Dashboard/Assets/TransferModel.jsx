import React from 'react'
import CancelAndCountinue from './CancelAndCountinue';
import { useDispatch } from "react-redux";
import { transferRequest } from "../../../features/account/accountSlice";
import { toast } from 'react-toastify';
import InputField from '../../sellItem/inputFieldWithlabel';

function TransferModel({ visible, onClose }) {
    const dispatch = useDispatch();
    const handleOnClose = () => { onClose() }

    const handleGetData = (e) => {
        e.preventDefault();
        if (!JSON.parse(localStorage.getItem("user"))) {
            toast.error("Login First");
            return
        }

        const userData = {
            accountNumber: JSON.parse(localStorage.getItem("user"))?._id,
        }
        dispatch(transferRequest(userData));
        handleOnClose()
    }

    const handlePriceChange = (e) => {
        // eslint-disable-next-line no-unused-vars
        let price = e.target.value;
    };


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

                        <form className="w-full p-5 md:p-10 mt-10 md:mt-5 flex-col justify-center items-center">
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

                                <div className="text-sm md:text-base my-5 flex justify-between ">
                                    <div className='w-[60%]'>
                                        <InputField
                                            name="number"
                                            label="Enter the amount here that you want to Transfer"
                                            onChange={handlePriceChange}
                                            type={"Number"}
                                            value={""}
                                            errorMessage="Password is Required"
                                        />
                                    </div>
                                    <div className='w-[35%]'>
                                        <InputField
                                            name="referralCode"
                                            label="Referral Code"
                                            // onChange={onChange}
                                            type={"text"}
                                            value={""}
                                            // value={formData.referralCode}
                                            errorMessage="Referral Code is Required"
                                        />
                                    </div>
                                </div>





                                <p className='my-3'>A confirmation email will be sent to both parties once the transfer has been completed.</p>
                            </div>

                            <CancelAndCountinue onClick={handleOnClose} onClickAPI={handleGetData} />
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TransferModel