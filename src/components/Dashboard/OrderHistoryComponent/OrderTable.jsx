import React from "react";
import Profile from "../../../assets/Profile.png";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchOrders } from "../../../features/order/orderSlice";

import { useState } from "react";
const brandData = [
  {
    logo: Profile,
    name: "Yaseen javaid",
    product:
      "FINALISSIMA WINNER OF COPA AMERICA AND UEFA CHAMPIONSHIP ITA VS ARG MESSI RARE MATCH ISSUED SHIRT",
    orderid: "12345678901922121",
    date: "05-02-2024",
    barCode: "!12112244665577899",
    status: "Paid",
  },
  {
    logo: Profile,
    name: "Faisal Rajpoot",
    product:
      "FINALISSIMA WINNER OF COPA AMERICA AND UEFA CHAMPIONSHIP ITA VS ARG MESSI RARE MATCH ISSUED SHIRT",
    orderid: "12345678901922121",
    date: "05-02-2024",
    barCode: "!12112244665577899",
    status: "Unpaid",
  },
  {
    logo: Profile,
    name: "Qurban Ali",
    product:
      "FINALISSIMA WINNER OF COPA AMERICA AND UEFA CHAMPIONSHIP ITA VS ARG MESSI RARE MATCH ISSUED SHIRT",
    orderid: "12345678901922121",
    date: "05-02-2024",
    barCode: "!12112244665577899",
    status: "Pending",
  },
];

function OrderTable({ title }) {
  const dispatch = useDispatch();

  const [tableData, setTableData] = useState([]);
  const { orders, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.orders
  );
  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch, title]);
  useEffect(() => {
    setTableData(orders);
  }, [orders, isLoading, isError, isSuccess, message]);
  console.log(tableData);

  return (
    <div className="rounded-md bg-[#272727] text-white px-5 py-5 shadow-default  sm:px-7.5 ">
      <div className="flex flex-col ">
        <div className="bg-[#414141] flex justify-between px-1 rounded-md sm:grid-cols-5">
          <div className="p-2.5 xl:p-5">
            <h5 className="font-medium uppercase ">Order Image</h5>
          </div>
          <div className="p-2.5 text-center xl:p-5">
            <h5 className="font-medium uppercase ">Price</h5>
          </div>
          <div className="p-2.5 text-center xl:p-5">
            <h5 className="font-medium uppercase ">Order ID</h5>
          </div>
          <div className="hidden p-2.5 text-center sm:block xl:p-5">
            <h5 className="font-medium uppercase ">Date</h5>
          </div>
          <div className="hidden p-2.5 text-center sm:block xl:p-5">
            <h5 className="font-medium uppercase ">Order Status</h5>
          </div>
          <div className="hidden p-2.5 text-center sm:block xl:p-5">
            <h5 className="font-medium uppercase ">Status</h5>
          </div>
        </div>

        {tableData?.map((brand, key) => (
          <div
            className={`my-2  flex justify-between sm:grid-cols-5 ${
              key === tableData.length - 1 ? "" : "border-b border-gray-700"
            }`}
            key={key}
          >
            <div className="flex items-center gap-3 p-2.5  w-[17%] ">
              <div className="flex-shrink-0">
                <img
                  src={Profile}
                  alt=""
                  className="bg-gray-700 rounded-full w-10 h-10"
                />
              </div>
              <p className="hidden text-black text-sm dark:text-white sm:block">
                {brand.client.firstName.toUpperCase()}
              </p>
            </div>

            <div className="flex items-center justify-center py-2  w-[25%]">
              <p className="text-white text-xs">{brand.price}</p>
            </div>

            <div className="flex items-center   py-2  w-[15%]">
              <p className="text-white ">{brand._id}</p>
            </div>

            <div className="flex items-center  py-2  w-[10%]">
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
            <div className="flex items-center justify-center  py-2  w-[20%]">
              <p className="text-white ">{brand.orderStatus}</p>
            </div>
            <div className="flex items-center justify-center p-2  w-[7%]">
              <p
                className={`inline-flex rounded-full bg-opacity-10 py-1 px-3 text-sm font-medium ${
                  brand.paymentStatus === "Paid"
                    ? "bg-green-700 text-green-500"
                    : brand.paymentStatus === "Unpaid"
                    ? "bg-red-700 text-red-500"
                    : "bg-yellow-700 text-yellow-500"
                }`}
              >
                {brand.paymentStatus}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderTable;
