import React, { useEffect, useState } from 'react'
import DefaultLayout from '../../../layout/DefaultLayout'
import { FaRegEye, FaEyeSlash } from "react-icons/fa";
import AssetsButton from './AssetsButton';
import { IoIosArrowDown } from "react-icons/io";
import DepositModel from './DepositModel';
import WithDrawModel from './WithDrawModel';
import TransferModel from './TransferModel';
import { useSelector, useDispatch } from "react-redux";
import { toast } from 'react-toastify';
import { reset } from '../../../features/account/accountSlice';
import Spinner from '../../Spinner';
import ListOfAssets from './ListOfAssets';
import { getCurrentUserDetails } from '../../../features/auth/authSlice';


const currencies = ['BHD', 'AED', 'PKR', 'USD', 'INR', 'SAR', 'OMR', 'KWD', 'PHP'];


function Assets() {
    const dispatch = useDispatch();
    const [isEyeOpen, SetEyeOpen] = useState(false);
    const [isArrow, setIsArrow] = useState(false);
    const { user, } = useSelector((state) => state.auth);

    const [isDeposit, setIsDeposit] = useState(false);
    const [isWithdrawl, setIsWithdrawl] = useState(false);
    const [isTransfer, setIsTransfer] = useState(false);

    const [estimatedBalance, setEstimatedBalance] = useState(0);
    const [selectedCurrency, setSelectedCurrency] = useState('BHD');
    const [conversionRates, setConversionRates] = useState({});
    const [originalBalance, setOriginalBalance] = useState(0); // New state for original balance

    const handleOnDepositClose = () => setIsDeposit(false);
    const handleOnWithdrawlClose = () => setIsWithdrawl(false);
    const handleOnTransferClose = () => setIsTransfer(false);

    // useEffect(() => {
    //     debugger
    //     dispatch(getCurrentUserDetails());
    // }, []);


    useEffect(() => {
        localStorage.setItem("user", JSON.stringify(user));

        if (JSON.parse(localStorage.getItem("user"))) {
            if (JSON.parse(localStorage.getItem("user"))?.estimatedBalance) {
                const balance = JSON.parse(localStorage.getItem("user"))?.estimatedBalance;
                setEstimatedBalance(balance);
                setOriginalBalance(balance); // Set original balance here
            }
        }
    }, [JSON.parse(localStorage.getItem("user"))])

    const { account, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.account
    );
    useEffect(() => {
        if (isError) {
            toast.error(message);
            dispatch(reset());
        }

        if (isSuccess) { // Add !isLoading check
            toast.success(account.message);
            dispatch(reset());
        }
    }, [account, dispatch, isError, isLoading, isSuccess, message]);
    // Fetch conversion rates when the component mounts
    useEffect(() => {
        fetch('https://api.exchangerate-api.com/v4/latest/BHD') // Replace with your API
            .then(response => response.json())
            .then(data => setConversionRates(data.rates));
        // dispatch(getCurrentUserDetails());
    }, []);

    // Convert the balance when the selected currency changes
    useEffect(() => {
        if (conversionRates[selectedCurrency]) {
            let newBalance = originalBalance * conversionRates[selectedCurrency];
            // Check if the balance has a decimal part
            if (newBalance % 1 !== 0) {
                newBalance = newBalance.toFixed(5); // Round to 5 decimal places
            }
            setEstimatedBalance(newBalance);
        }
    }, [selectedCurrency]);
    return (
        <DefaultLayout>
            <div className=' flex flex-col md:flex md:flex-row  items-center justify-between md:gap-10 gap-5 text-white' >
                <div className="rounded-xl bg-[#272727] py-6 px-7.5 shadow-default w-full px-5">

                    <div className='w-full flex flex-col md:flex md:flex-row justify-between gap-5 items-start'>
                        <div className='flex flex-col justify-start gap-2 '>
                            <span className='flex items-center gap-4'>
                                <h1 className='text-xl md:text-2xl font-semibold'>Aurum Balance</h1>

                                {(isEyeOpen === false) ?
                                    <FaRegEye className='text-yellow-500 cursor-pointer' onClick={() => SetEyeOpen(!isEyeOpen)} /> :
                                    <FaEyeSlash className='cursor-pointer' onClick={() => SetEyeOpen(!isEyeOpen)} />}
                            </span>
                            <div className='flex gap-2 items-center'>
                                <h1 className='text-2xl font-semibold'>{(isEyeOpen === false) ? `${estimatedBalance} ` : '****'}
                                    <span className='text-yellow-500 text-sm font-mono ml-[1px]'> {selectedCurrency}</span>
                                </h1>
                                <div className='cursor-pointer text-yellow-500'>
                                    <IoIosArrowDown className='w-4 h-4 ' onClick={() => setIsArrow(!isArrow)} />
                                    {isArrow &&
                                        <div className="absolute rounded-md shadow w-12 bg-[#474747]">
                                            <ul className="p-1 text-sm text-white text-center">
                                                {currencies.map(currency => (
                                                    <li onClick={() => setSelectedCurrency(currency)}>
                                                        <p className="hover:text-yellow-500 text-white font-mono" onClick={() => setIsArrow(!isArrow)}>{currency}</p>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    }
                                </div>
                            </div>
                            <h1 className='text-sm font-mono'>≈ {selectedCurrency} {(isEyeOpen === false) ? `${estimatedBalance} ` : '****'}</h1>
                        </div>
                        <div className=' flex justify-between items-center gap-5 '>
                            <AssetsButton text="Deposit" onClick={() => setIsDeposit(true)} />
                            <AssetsButton text="Withdraw" onClick={() => setIsWithdrawl(true)} />
                            <AssetsButton text="Transfer" onClick={() => setIsTransfer(true)} />
                        </div>
                    </div>
                </div>
                {isLoading ? <Spinner /> : <></>}
                <DepositModel visible={isDeposit} onClose={handleOnDepositClose} />
                <TransferModel visible={isTransfer} onClose={handleOnTransferClose} />
                <WithDrawModel visible={isWithdrawl} onClose={handleOnWithdrawlClose} />
            </div>


            <ListOfAssets />
        </DefaultLayout>
    )
}

export default Assets