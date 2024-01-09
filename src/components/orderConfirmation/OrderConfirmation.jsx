/* eslint-disable jsx-a11y/anchor-is-valid */
import React from "react";
import TitleAndDescription from "../titleAndDescription/TitleAndDescription";
import { useLocation, Link } from "react-router-dom";
import ConfettiComponent from "../confettiComponent/ConfettiComponent";
// import Confetti from "../confetti/confetti";

const OrderConfirmation = () => {
  const location = useLocation();
  // const orderDetails = location.state;
  // console.log(orderDetails);

  return (
    <div className="px-4 md:px-10 py-5">
      <TitleAndDescription
        title={"Thank You ...!"}
        discription={
          "Your order has been confirmed with the following details!"
        }
      />
      <ConfettiComponent />
      <div className="flex items-center justify-center">
        <div className="p-2 md:p-2 rounded shadow-lg bg-gradient-to-r from-purple-500 via-green-500 to-blue-500">
          <div className="flex flex-col items-center space-y-2 bg-white p-4 md:p-10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="text-green-600 w-16 h-16 md:w-28 md:h-28"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div className="text-center">
              <h2 className="text-lg md:text-xl mb-2">Order Id.</h2>
              <p className="font-semibold text-xl md:text-2xl mb-6">
                {/* {orderDetails._id} */}
              </p>
              <hr />
              <div className="grid grid-cols-2 items-center mb-4 md:mb-6 mt-16">
                <span className="text-center md:text-left">
                  Total Quantity:
                </span>
                <span className="text-right font-semibold">
                  {/* {orderDetails.totalQuantity} */}
                </span>
              </div>

              <hr className="my-4" />
              <div className="flex justify-between ">
                <span className="font-extrabold text-lg md:text-2xl">
                  Total Price:
                </span>
                <span className="font-extrabold text-lg md:text-2xl">
                  {/* ${orderDetails.totalPrice.toFixed(2)} */}
                </span>
              </div>
              <hr className="my-4" />
            </div>

            <Link
              to="/product"
              className="inline-flex items-center px-4 py-3 md:px-5 md:py-4 text-white bg-blue-500 border rounded-full hover:bg-blue-600"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-3 h-3 md:w-4 md:h-4 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 16l-4-4m0 0l4-4m-4 4h18"
                />
              </svg>
              <span className="text-sm md:text-base font-medium">
                Continue Shopping
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
