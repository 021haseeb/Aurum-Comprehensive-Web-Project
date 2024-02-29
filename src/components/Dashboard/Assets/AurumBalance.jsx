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
import { getCurrentUserDetails } from '../../../features/auth/authSlice';
import Profile from "../../../assets/Profile.png";
import { fetchOrders, checkPaymentStatus } from "../../../features/order/orderSlice";
import { useParams } from "react-router-dom";

const currencies = ['BHD', 'AED', 'PKR', 'USD', 'INR', 'SAR', 'OMR', 'KWD', 'PHP'];

function AurumBalance({ title }) {
    const dispatch = useDispatch();
    const [isEyeOpen, SetEyeOpen] = useState(false);
    const [isArrow, setIsArrow] = useState(false);
    const [isDeposit, setIsDeposit] = useState(false);
    const [isWithdrawl, setIsWithdrawl] = useState(false);
    const [isTransfer, setIsTransfer] = useState(false);
    const [estimatedBalance, setEstimatedBalance] = useState(0);
    const [selectedCurrency, setSelectedCurrency] = useState('BHD');
    const [conversionRates, setConversionRates] = useState({});
    const [originalBalance, setOriginalBalance] = useState(0); // New state for original balance

    const { orderId } = useParams();
    const [seletedOrer, setSelectedOrder] = useState(null);
    const [tableData, setTableData] = useState([]);
    const { orders, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.orders
    );

    const { account } = useSelector(
        (state) => state.account
    );
    const handleOnDepositClose = () => setIsDeposit(false);
    const handleOnWithdrawlClose = () => setIsWithdrawl(false);
    const handleOnTransferClose = () => setIsTransfer(false);

    // currency functionality start
    useEffect(() => {
        dispatch(getCurrentUserDetails());
    });
    useEffect(() => {
        if (JSON.parse(localStorage.getItem("user"))) {
            if (JSON.parse(localStorage.getItem("user"))?.estimatedBalance) {
                const balance = JSON.parse(localStorage.getItem("user"))?.estimatedBalance;
                setEstimatedBalance(balance);
                setOriginalBalance(balance); // Set original balance here
            }
        }
    }, [])


    useEffect(() => {
        if (isError) {
            toast.error(message);
            dispatch(reset());
        }

        if (isSuccess) { // Add !isLoading check
            toast.success(account);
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
    // currency functionality end


    // // Table functionality start
    useEffect(() => {

        var currentUser = JSON.parse(localStorage.getItem('user'))?._id
        if (orderId && currentUser && seletedOrer === null) {
            var filter = {
                OrderId: orderId,
                userId: currentUser
            }
            dispatch(checkPaymentStatus(filter));
        }
        if (currentUser && seletedOrer === null) {
            var currentUserId = {
                userId: currentUser
            }
            dispatch(fetchOrders(currentUserId));
        }
    }, [dispatch, title, orderId, seletedOrer])


    useEffect(() => {
        if (isSuccess && orders?.orders) {
            if (seletedOrer) {
                toast.success(orders?.orders[0].paymentStatus)
                setSelectedOrder(null)
            }
            setTableData(orders?.orders ?? [])
        }
        if (isError) {
            toast.error(message)
        }
        if (isLoading) {

        }


    }, [seletedOrer, orders, isLoading, isError, isSuccess, message, dispatch]);

    const onClichPaymentStatus = (id) => {
        var currentUser = JSON.parse(localStorage.getItem('user'))?._id
        if (id && currentUser) {
            var filter = {
                OrderId: id,
                userId: currentUser
            }
            setSelectedOrder(id)
            dispatch(checkPaymentStatus(filter));
        }
    }


    const packageData = [
        {
            name: 'Free package',
            price: 0.0,
            invoiceDate: `Jan 13,2023`,
            status: 'Paid',
        },

    ];

    // Table functionality end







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
                                        <div className="absolute rounded-md shadow w-12 z-50 bg-[#474747]">
                                            <ul className="p-1 text-sm text-white text-center">
                                                {currencies.map(currency => (
                                                    <li onClick={() => setSelectedCurrency(currency)} key={currency}>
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

            <div className='my-5'>
                <h1 className="text-white text-center font-semibold text-2xl ">Aurum Balance History</h1>

                <div className="rounded-md bg-[#272727] text-white px-5 my-5 py-5 shadow-default  sm:px-7.5 ">
                    {isLoading && <Spinner />}
                    <div className="flex flex-col overflow-auto  scrollbar-hide lg:h-[50vh] 2xl:h-[60vh] h-[60vh]">
                        <div className="max-w-full overflow-x-auto  scrollbar-hide">
                            <table className="w-full table-auto">
                                <thead className="">
                                    <tr className="bg-[#414141] text-center  rounded-md">
                                        <th className="lg:w-[15%] w-[20rem] py-4 px-4  font-medium text-white">
                                            Profile
                                        </th>
                                        <th className="lg:w-[5%] py-4 px-4 font-medium text-white">
                                            Price
                                        </th>
                                        <th className="lg:w-[20%] py-4 px-4 font-medium text-white">
                                            User ID
                                        </th>
                                        <th className="lg:w-[20%] py-4 px-4 font-medium text-white">
                                            Date
                                        </th>
                                        <th className="lg:w-[15%] md:w-[17%]  py-4 px-4 font-medium text-white">
                                            Balance Status
                                        </th>
                                        <th className="lg:w-[10%] py-4 px-4 font-medium text-white">
                                            Status
                                        </th>
                                        {/* <th className="lg:w-[10%]py-4 px-4 font-medium text-white">
                                    Action
                                </th> */}
                                    </tr>
                                </thead>
                                <tbody className="">
                                    {tableData?.map((brand, key) => (
                                        <tr className={`cursor-pointer mx-10 border-b border-gray-700  ${key === tableData.length - 1 ? "" : ""}`} key={key}>
                                            <td className="text-center py-3">
                                                <div className="flex items-center gap-2">
                                                    <img
                                                        src={Profile}
                                                        alt=""
                                                        className="bg-gray-700 rounded-full w-10 h-10"
                                                    />
                                                    <p className="text-sm text-white sm:block">
                                                        {brand.client?.firstName.toUpperCase()}
                                                    </p>
                                                </div>
                                            </td>
                                            <td className=" text-center ">
                                                <h5 className="font-medium text-white pl-5 lg:pl-0">
                                                    {brand.price}
                                                </h5>
                                            </td>
                                            <td className=" text-center">
                                                <h5 className="font-medium text-white">
                                                    {brand._id}
                                                </h5>
                                            </td>
                                            <td className=" text-center ">
                                                <h5 className="font-medium text-white w-[7rem] lg:w-full">
                                                    {new Date(brand.createdAt).toLocaleDateString("en-US", {
                                                        year: "numeric",
                                                        month: "short",
                                                        day: "numeric",
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                        second: "2-digit",
                                                        hour12: true,
                                                    })}
                                                </h5>
                                            </td>
                                            <td className=" text-center">
                                                <p className="text-white">
                                                    {brand.orderStatus}
                                                </p>
                                            </td>
                                            <td className=" text-center ">
                                                <p className={`inline-flex rounded-full bg-opacity-10 py-1 px-3 text-sm font-medium ${brand.paymentStatus === "Paid"
                                                    ? "bg-green-700 text-green-500"
                                                    : brand.paymentStatus === "Unpaid"
                                                        ? "bg-red-700 text-red-500"
                                                        : "bg-yellow-700 text-yellow-500"
                                                    }`} >
                                                    {brand.paymentStatus}
                                                </p>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

        </DefaultLayout>
    )
}

export default AurumBalance