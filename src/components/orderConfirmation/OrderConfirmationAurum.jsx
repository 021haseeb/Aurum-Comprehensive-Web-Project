/* eslint-disable jsx-a11y/anchor-is-valid */
import React from "react";
import { Link } from "react-router-dom";
import confirmtick from "../../assets/ConfirmProduct.svg";
import LoginAndSign from "../button/LoginAndSign";

const OrderConfirmationAurum = ({ orderNumber, handleCloseModal }) => {
  // const location = useLocation();
  // // const orderDetails = location.state;

  return (
    <div className="flex items-center justify-center mx-auto">
      <div className="p-2 md:p-2 rounded ">
        <div className="flex flex-col items-center space-y-2  p-4 md:p-10">
          {/* Tick SVG for order confirmation */}
          <img
            src={confirmtick}
            alt=""
            className="lg:w-[80px] lg:h-[80px] w-[50px] h-[50px]"
          />
          <p className="text-white text-2xl  lg:text-[40px] font-medium leading-normal lg:leading-[51.20px]">
            Prefer a bank transfer?
          </p>
          <p className="text-white text-2xl  lg:text-[40px] font-medium leading-normal lg:leading-[51.20px]">
            It's easy!
          </p>
          {/* <div className="text-center"><span className="text-white text-xl font-bold  leading-relaxed">Your Order No. </span><span className="text-yellow-400 text-xl font-bold  leading-relaxed">QRT23456789703</span></div> */}
          <p className=" lg:w-[593.53px] text-white  text-xl leading-relaxed">
            For local transfers within the Kingdom of Bahrain, make your payments to IBAN {" "}
            <a
              href="mailto:info@aurum.com"
              className="text-yellow-400 text-xl font-bold leading-relaxed"
            >
              BH69ALSA00255866100100
            </a>{" "}
            and email a copy of your transaction receipt alongside the product name to
            <a
              href="mailto:acquisitions@aurummt.com"
              className="text-yellow-400 text-xl font-bold leading-relaxed">
              {" "}acquisitions@aurummt.com!
            </a>
            <p className="mt-4">For international transfers, please refer to the email we have sent you, where you will find the necessary details for making the payment.</p>
            <p className="mt-4">Once your payment has been verified- your dashboard will reflect your purchase</p>
            <h5 className="mt-4">Thank you!</h5>
          </p>

          <div className=" pt-2 lg:pt-5" onClick={handleCloseModal}>
            <LoginAndSign Text="Continue shopping" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationAurum;
