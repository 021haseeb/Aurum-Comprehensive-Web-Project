/* eslint-disable no-unused-vars */
import React, { useEffect } from "react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import confirmtick from "../assets/ConfirmProduct.svg";
import UnConfirmProduct from "../assets/UnConfirmProduct.svg";
import LoginAndSign from "../components/button/LoginAndSign";

function PaymentResponse() {
  const { resCode } = useParams();
  const [showResponse, setShowResponse] = useState("");
  useEffect(() => {
    let response = "";
    switch (resCode) {
      case '00':
        response = 'Your Payment has been successfully processed!';
        break;
      case '05':
        response = 'Please contact issuer';
        break;
      case '14':
        response = 'Invalid card number';
        break;
      case '33':
        response = 'Expired card';
        break;
      case '36':
        response = 'Restricted card';
        break;
      case '38':
        response = 'Allowable PIN tries exceeded';
        break;
      case '51':
        response = 'Insufficient funds';
        break;
      case '54':
        response = 'Expired card';
        break;
      case '55':
        response = 'Incorrect PIN';
        break;
      case '61':
        response = 'Exceeds withdrawal amount limit';
        break;
      case '62':
        response = 'Restricted Card';
        break;
      case '65':
        response = 'Exceeds withdrawal frequency limit';
        break;
      case '75':
        response = 'Allowable number PIN tries exceeded';
        break;
      case '76':
        response = 'Ineligible account';
        break;
      case '78':
        response = 'Refer to Issuer';
        break;
      case '91':
        response = 'Issuer is inoperative';
        break;
      case '400':
        response = 'Order or Transection Not Found';
        break;
      default:
        response = 'Issuer is inoperative';
        break;
    }

    setShowResponse(response)
  }, [resCode])


  return (
    <div className="fixed inset-0 text-white bg-black bg-opacity-30 backdrop-blur-sm z-50 flex justify-center items-center ">

     {resCode==="00"? <div className="flex flex-col justify-center items-center gap-2">
        <img
          src={confirmtick}
          alt=""
          className="w-[50px] h-[50px]"
        />
        <h1 className="text-2xl font-semibold leading-8 tracking-tight md:text-3xl text-center text-white">
          {showResponse}
        </h1>
        <p className=" lg:w-[593.53px] text-white  text-xl leading-relaxed text-center">
        Your order is now confirmed and can be found in your Dashboard under “Orders”.
          {/* <a
            href="mailto:acquisitions@aurummt.com"
            className="text-yellow-400 text-xl font-bold leading-relaxed">
            {" "}acquisitions@aurummt.com!
          </a> */}
  <br/>
          <strong>Thank you for choosing Aurum- we hope you enjoy your order!</strong>
        </p>
        <Link to="/Marketplace" >
          <LoginAndSign Text="Continue shopping" />
        </Link>
      </div>:
      
      <div className="flex flex-col justify-center items-center gap-2">
        <img
          src={UnConfirmProduct}
          alt=""
          className="w-[50px] h-[50px]"
        />
        <h1 className="text-2xl font-semibold leading-8 tracking-tight md:text-3xl text-center text-white">
          {/* {showResponse} */}
          Unfortunately, <br/> Your payment was not processed successfully on Aurum. 
        </h1>
        <p className=" lg:w-[593.53px] text-white  text-xl leading-relaxed text-center">
        Please review your payment information and attempt the transaction again. 
        <br/>
        Our team is available to assist you with any issues. 
        <br/>
          <strong >We regret any inconvenience this may have caused and look forward to completing your order.</strong>
          {/* <h5 className="my-5 text-4xl text-center">We regret any inconvenience this may have caused and look forward to completing your order.</h5> */}
        </p>
        <Link to="/Marketplace" >
          <LoginAndSign Text="Continue shopping" />
        </Link>
      </div>
      
      
      }
    </div>



  );
}

export default PaymentResponse;
