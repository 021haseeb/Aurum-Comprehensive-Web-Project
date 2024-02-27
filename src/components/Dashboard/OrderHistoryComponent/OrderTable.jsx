import React from "react";
import Profile from "../../../assets/Profile.png";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchOrders, checkPaymentStatus } from "../../../features/order/orderSlice";
import SearchBar from '../OrderHistoryComponent/SearchBar'
import { useParams } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";
import Spinner from "../../Spinner";
import ShippingModel from "./ShippingModel";
import WalletModel from "./WalletModel";


function OrderTable({ title }) {
    const [shippingModel, setShippingModel] = useState(false);
    const [walletModel, setWalletModel] = useState(false);
    const dispatch = useDispatch();
    const { orderId } = useParams();
    const [seletedOrer, setSelectedOrder] = useState(null);
    const [tableData, setTableData] = useState([]);
    const { orders, isLoading, isError, isSuccess, message } = useSelector(
        (state) => state.orders
    );

    const handleOnShippingClose = () => setShippingModel(false);
    const handleOnWalletClose = () => setWalletModel(false);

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

    return (
        <div className="rounded-md bg-[#272727] text-white px-5 py-5 shadow-default  sm:px-7.5 ">
            <div className='mb-5 md:w-[40%]'>
                <SearchBar />
            </div>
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
                                    Order ID
                                </th>
                                <th className="lg:w-[20%] py-4 px-4 font-medium text-white">
                                    Date
                                </th>
                                <th className="lg:w-[15%] md:w-[17%]  py-4 px-4 font-medium text-white">
                                    Order Status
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
                                    {/* <td className=" text-center  py-2  w-[10rem]  lg:w-[5%]">
                                        <div className="flex justify-between items-center gap-1">
                                            <div className="p-1 bg-[#474747] rounded  hover:shadow-sm
                                             hover:shadow-yellow-500 text-xs" onClick={() => setShippingModel(true)}>Shipping</div>
                                            <div className="p-1 bg-[#474747] rounded  hover:shadow-sm
                                             hover:shadow-yellow-500 text-xs" onClick={() => setWalletModel(true)}>Wallet</div>

                                        </div>
                                    </td> */}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* <ShippingModel visible={shippingModel} onClose={handleOnShippingClose} /> */}
                {/* <WalletModel visible={walletModel} onClose={handleOnWalletClose} /> */}

            </div>
        </div>
    );
}

export default OrderTable;
