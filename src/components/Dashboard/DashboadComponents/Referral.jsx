import React, { useState, useEffect } from "react";
import Bgreferal from "../../../assets/Bgreferal.png";
import bgModel from "../../../assets/bg-Model.png";
import LoginAndSign from "../../button/LoginAndSign";
import CardDataStats from "./CardDataStats";
import { RiMedal2Line } from "react-icons/ri";
import { useSelector, useDispatch } from "react-redux";
import { getReferrals } from "../../../features/auth/authSlice";
import ReferalInvite from '../ReferralComponent/ReferalInvite'
import ReferalLink from "../ReferralComponent/ReferalLink";
import ReferralCode from "../ReferralComponent/ReferralCode";
import ReferralModel from "../ReferralComponent/ReferralModel";
import Svg from "../ReferralComponent/Svg";


function Referral() {
  const [showMyModel, setShowMyModel] = useState(false);
  const dispatch = useDispatch();
  const [modal, setModal] = useState(false);
  const [accountRef, setAccountRef] = useState([]);
  const [refCount, setRefCount] = useState(0);
  const [logedUser, setLogedUser] = useState({});

  const handleOnClose = () => setShowMyModel(false);

  const { users, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth);
  console.log(users, isLoading, isError, isSuccess, message)
  useEffect(() => {
    if (isSuccess && users) {
      setAccountRef(users.referrals)
      setRefCount(users.totalReferralsCount)
    }

  }, [dispatch, users, isLoading, isError, isSuccess, message])

  useEffect(() => {
    setLogedUser(JSON.parse(localStorage.getItem('user')))
    var currentUser = JSON.parse(localStorage.getItem('user'))?._id
    if (currentUser && !users.length) {
      var filter = {
        userId: currentUser
      }
      dispatch(getReferrals(filter));
    }
  }, [])
  return (
    <div className="flex flex-col  justify-center items-center gap-10 ">
      <div className={` w-full flex justify-center items-center 
                h-[400px] sm:h-[400px] md:h-[400px] lg:h-[410px] xl:h-[450px] 2xl:h-[500px]`}
        style={{
          backgroundImage: `url(${Bgreferal})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}
      >
        <div className="flex flex-col lg:flex lg:flex-row md:w-[95%] lg:w-full justify-between items-center lg:gap-10  gap-5 p-3.5 lg:p-10 ">
          <div className="lg:w-[50%]  lg:mx-[2.5rem] 2xl:px-10 flex-col justify-center items-center">
            <h1 className="text-white text-3xl md:text-4xl lg:text-6xl  font-semibold">
              Get more advantage for Trading.
            </h1>
          </div>
          <div className=" w-full lg:w-[50%] p-5 md:p-10  rounded-lg bg-black md:flex items-center justify-center  ">
            <div className="flex flex-col gap-3  w-full">
              <ReferralCode
                text={`${JSON.parse(localStorage.getItem("user"))?.referralCode} `}
                Value={`${JSON.parse(localStorage.getItem("user"))?.referralCode} `}
                placeholder='Referral-ID'
              />
              <ReferalLink
                text={`https://www.aurummt.com/Register/${JSON.parse(localStorage.getItem("user"))?.referralCode} `}
                Value={`https://www.aurummt.com/Register/${JSON.parse(localStorage.getItem("user"))?.referralCode} `}
                placeholder='Link'
              />

              <LoginAndSign
                Text="Invite Friends" />
              <ReferalInvite />

            </div>
          </div>
        </div>
      </div>
      {/*  */}
      <div className="px-5 lg:px-[8rem] 2xl:px-[13rem] w-full  mb-[10rem]">
        <div className="flex justify-between items-center mb-3 px-1">
          <div className="flex items-center  md:gap-3 gap-2 ">
            <Svg />
            <h1 className="lg:text-3xl  font-semibold text-white capitalize">
              Overview
            </h1>
          </div>
          <button
            className="btn text-xs lg:text-base  text-yellow-500 capitalize" onClick={() => setShowMyModel(true)}> {" "}
            View Top Referrers
          </button>
        </div>

        <div className="rounded-lg  bg-[#272727] grid  lg:w-full p-5  ">
          <div className="flex  md:flex-row gap-5 justify-around items-center ">
            <CardDataStats UserId="User Id" IdNumber={logedUser?.email} />
            <hr class="h-16 border border-yellow-500 rounded-full "></hr>
            <CardDataStats UserId="Total Referrals" IdNumber={refCount} />
          </div>
        </div>  

        <ReferralModel visible={showMyModel} onClose={handleOnClose} />
      </div>
    </div>

  );
}

export default Referral;
