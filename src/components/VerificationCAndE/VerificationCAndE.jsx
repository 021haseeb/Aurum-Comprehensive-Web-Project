import React, { useState, useEffect } from "react";
import "./index.css";
import LoginAndSign from "../button/LoginAndSign";
import EmailVerification from "./EmailVerification";
import SmsVerification from "./SmsVerification";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import {
  confirmRegOTP,
  reset,
  confirmLoginOTP,
  resendLoginOTP,
} from "../../features/auth/authSlice";
import Spinner from "../Spinner";
function VerificationCAndE() {
  const [phoneOtp, setPhoneOtp] = useState(new Array(4).fill(""));
  const [emailOtp, setEmailOtp] = useState(new Array(4).fill(""));
  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );

  console.log(user, isLoading, isError, isSuccess, message);

  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (isError) {
      toast.error(message);
      dispatch(reset());
    }
    debugger;
    if (isSuccess && user?.token) {
      toast.success(user.message);
      localStorage.setItem("user", JSON.stringify(user.user));
      localStorage.setItem("token", JSON.stringify(user.token));
      dispatch(reset());
      navigate("/");
    }
    if (isSuccess && user.message && !user?.token) {
      toast.success(user.message);
      dispatch(reset());
      
    }
  }, [dispatch, isError, isSuccess, message, navigate, user]);

  const handleSubmit = (e) => {
    console.log(location.state);

    e.preventDefault();
    debugger;
    const phoneOTP = phoneOtp.join("");
    const emailOTP = emailOtp.join("");
    console.log(phoneOTP, emailOTP);
    if (phoneOTP.length && emailOTP.length) {
      const userData = {
        phoneOTP,
        emailOTP,
        userId: location.state.userId,
        // userId:"65b8dddb4f3317c205f5c9e3"
      };
      if (location.state.lastPage === "Register") {
        dispatch(confirmRegOTP(userData));
      } else if (location.state.lastPage === "Login") {
        dispatch(confirmLoginOTP(userData));
      } else {
        toast.error("Did not follow actual flow to Signup or Login");
      }
    } else {
      toast.error("OPTs are Required");
    }
  };
  const reSendOTPs = () => {
    console.log(location.state.userId);
    if (location.state.userId) {
      dispatch(
        resendLoginOTP({
          userId: location.state.userId,
        })
      );
    }
  };
  if (isLoading) {
    <Spinner />;
  }
  return (
    <div className="flex justify-center items-center my-10 ">
      <div className="rounded-lg shadow  bg-[#1B1B1B] p-10 w-[550px] ">
        <h1 className="text-white font-semibold text-xl">
          {" "}
          Please enter the OTP's to verify your Account
        </h1>
        <div className="">
          {
            <form action="" onSubmit={handleSubmit}>
              <div className="flex flex-col ">
                <div>
                  <SmsVerification
                    setPhoneOtp={setPhoneOtp}
                    phoneOtp={phoneOtp}
                  />
                </div>

                <hr className="my-10  border-[#404040]" />
                {/* Email */}
                <EmailVerification
                  setEmailOtp={setEmailOtp}
                  emailOtp={emailOtp}
                />
                <div className="flex flex-col space-y-5 md:mt-10 ">
                  <LoginAndSign Text="Confirm OTP" />

                  <div className="flex flex-row items-center justify-center text-center text-sm font-medium space-x-1 text-gray-500">
                    <p>Didn't recieve Code?</p>{" "}
                    <span
                      className="flex flex-row items-center text-yellow-500 hover:cursor-pointer"
                      onClick={reSendOTPs}
                    >
                      Resend
                    </span>
                  </div>
                </div>
              </div>
            </form>
          }
        </div>
      </div>
    </div>
  );
}

export default VerificationCAndE;
