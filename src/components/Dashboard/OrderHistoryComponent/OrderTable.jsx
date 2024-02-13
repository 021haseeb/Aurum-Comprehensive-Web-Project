import React from "react";
import Profile from "../../../assets/Profile.png";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchOrders, checkPaymentStatus } from "../../../features/order/orderSlice";
import SearchBar from '../OrderHistoryComponent/SearchBar'
import { useParams } from "react-router-dom";
import { useState } from "react";

import ActionModel from "./ActionModel";
import { toast } from "react-toastify";
import Spinner from "../../Spinner";


function OrderTable({ title }) {
    const dispatch = useDispatch();
    const { orderId } = useParams();
    const [seletedOrer, setSelectedOrder] = useState(null);
    const [tableData, setTableData] = useState([]);
    const { orders, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.orders
    );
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

    return (
        <div className="rounded-md bg-[#272727] text-white px-5 py-5 shadow-default  sm:px-7.5 ">
            <div className='lg:mb-5 md:w-[40%]'>
                <SearchBar />
            </div>
            {isLoading && <Spinner />}
            <div className="flex flex-col ">
                <div className="bg-[#414141] flex justify-between rounded-md sm:grid-cols-5">
                    <div className="p-2.5 xl:p-5  w-[17%]">
                        <h5 className="font-medium uppercase ">Profile</h5>
                    </div>
                    <div className="p-2.5 text-center xl:p-5   w-[5%]">
                        <h5 className="font-medium uppercase ">Price</h5>
                    </div>
                    <div className="p-2.5 text-center xl:p-5  w-[23%]">
                        <h5 className="font-medium uppercase ">Order ID</h5>
                    </div>
                    <div className="hidden p-2.5 text-center sm:block xl:p-5  w-[20%]">
                        <h5 className="font-medium uppercase ">Date</h5>
                    </div>
                    <div className="hidden p-2.5 text-center  sm:block xl:p-5   w-[15%]">
                        <h5 className="font-medium uppercase ">Order Status</h5>
                    </div>
                    <div className="hidden p-2.5 text-center sm:block xl:p-5  w-[9%]">
                        <h5 className="font-medium uppercase ">Status</h5>
                    </div>
                    <div className="hidden p-2.5 text-center sm:block xl:p-5  w-[9%]">
                        <h5 className="font-medium uppercase ">Action</h5>
                    </div>
                </div>

                <div className="border overflow-y-scroll overflow-x-scroll w-full h-[32rem] 2xl:h-[32rem] md:h-[21rem]">
                    {tableData?.map((brand, key) => (
                        <div
                            className={` cursor-pointer w-full justify-between hover:bg-[#414141]/80 rounded-md my-2 flex  sm:grid-cols-5 ${key === tableData.length - 1 ? "" : "border-b border-gray-700"
                                }`}
                            key={key}
                        >
                            <div className="flex  items-center gap-2 p-2.5 w-full md:w-[17%] ">
                                <div className="flex-shrink-0">
                                    <img
                                        src={Profile}
                                        alt=""
                                        className="bg-gray-700 rounded-full w-10 h-10"
                                    />
                                </div>
                                <p className="hidden text-black text-sm dark:text-white sm:block">
                                    {brand.client?.firstName.toUpperCase()}
                                </p>
                            </div>

                            <div className="flex items-center justify-center py-2   w-full md:w-[5%]">
                                <p className="text-white ">{brand.price}</p>
                            </div>

                            <div className="flex items-center justify-center  py-2  w-[23%]">
                                <p className="text-white ">{brand._id}</p>
                            </div>

                            <div className="flex items-center justify-center py-2  w-[20%]">
                                {/* <p className="text-white ">{Date(brand.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}</p> */}
                                <p className="text-white">
                                    {new Date(brand.createdAt).toLocaleDateString("en-US", {
                                        year: "numeric",
                                        month: "short",
                                        day: "numeric",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                        second: "2-digit",
                                        hour12: true,
                                    })}
                                </p>
                            </div>
                            <div className="flex items-center justify-center  py-2   w-[15%]">
                                <p className="text-white ">{brand.orderStatus}</p>
                            </div>
                            {/* */}
                            <div className="flex items-center justify-center p-2  w-[10%]" >
                                <p
                                    className={`inline-flex rounded-full bg-opacity-10 py-1 px-3 text-sm font-medium ${brand.paymentStatus === "Paid"
                                        ? "bg-green-700 text-green-500"
                                        : brand.paymentStatus === "Unpaid"
                                            ? "bg-red-700 text-red-500"
                                            : "bg-yellow-700 text-yellow-500"
                                        }`}
                                // onClick={()=>onClichPaymentStatus(brand._id)} 
                                >
                                    {brand.paymentStatus}
                                </p>
                            </div>
                            <div className="flex items-center justify-center  py-2   w-[5%]">
                                <ActionModel />
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default OrderTable;
