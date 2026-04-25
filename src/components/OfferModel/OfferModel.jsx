/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import React from "react";
import InputField from "../sellItem/inputFieldWithlabel";
import {  useSelector } from "react-redux";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
const OfferModel = ({ visible, onClose, setNewPrice, newPrice, submitNewOffer }) => {
  
  const { user, } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  
useEffect(()=>{
if(visible){
  if (user?.kycVerified) {
    localStorage.setItem("user", JSON.stringify(user));
    if (user.kycVerified === 'Rejected') {
      toast.error('Your KYC Is Rejected ')
      // navigate("/")
      handleOnClose()
      return null;
    }
    if (user?.kycVerified === 'Pending') {
      toast.warning('Compelete Your KYC now it is pending.')
      navigate("/KYC")
    }
    if (user?.kycVerified === 'in Review') {
      toast.warning('Your KYC is Under Review. ')
      // navigate("/")
      handleOnClose()
      return null;
    }

  } else {
    if (!user?.kycVerified) {
      toast.warning('Add Your KYC.')
      navigate("/KYC")
    }
  }
}
},[visible])
if (!visible) return null;
  const handleOnClose = () => {
    onClose();
  };

  const handlePriceChange = (e) => {
    setNewPrice(e.target.value);
  };

  return (
    <div className="mx-1 fixed inset-0 text-white bg-black bg-opacity-30 backdrop-blur-sm z-50 flex justify-center items-center ">
      <div
        className={`rounded-xl modal inset-0 z-10 flex
            flex-col items-center justify-center  
            shadow-lg  transform transition-all bg-[#272727] `}
      >
        <div className="w-full  transition-all transform sm:max-w-2xl">
          <div className="modal-box rounded-md flex flex-col justify-center items-center">
            <button
              className="bg-[#444444] p-1 w-8 font-bold rounded-full absolute right-4 top-4"
              onClick={handleOnClose}
            >✕</button>

            <div className="w-full p-10 mt-3 flex-col justify-center items-center">
              <h1 className="text-white text-center text-2xl md:text-3xl font-semibold mb-5">
                Enter the<span className="text-yellow-500"> Offer.</span>
              </h1>
              <div className="text-sm md:text-base">
                <InputField
                  name="number"
                  label="Enter New Amount"
                  onChange={handlePriceChange}
                  type={"Number"}
                  value={newPrice}
                  errorMessage="Password is Required"
                />
              </div>
              <button
                onClick={submitNewOffer}
                type="button"
                className="w-full mt-5  font-semibold capitalize text-[#262626] bg-[#FEBA12]  rounded-lg text-sm px-5 py-2 text-center hover:scale-105 duration-300 "
              >
                Amount Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferModel;
