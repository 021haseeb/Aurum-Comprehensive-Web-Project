import React, { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router-dom";

function PaymentResponse() {
  const { resCode } = useParams();
  const [showResponse, setShowResponse] = useState("");
useEffect(()=>{
  let response="";
  switch (resCode) {
    case '00':
      response = 'Payment Successful ';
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
},[resCode])


  return (
    <>
      <section className="border">
        <div className="flex justify-center items-center my-10 ">
          <div className="rounded-lg shadow  bg-[#1B1B1B]  w-[550px]">
            <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
              <h1 className="text-2xl font-semibold leading-8 tracking-tight md:text-2xl text-center text-white">
              {showResponse}
              </h1>
              <hr className=" border border-[#FEBA12]" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default PaymentResponse;
