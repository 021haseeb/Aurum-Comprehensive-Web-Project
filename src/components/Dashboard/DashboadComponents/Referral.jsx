import React, { useState, useEffect } from "react";
import Bgreferal from "../../../assets/Bgreferal.png";
import bgModel from "../../../assets/bg-Model.png";
import LoginAndSign from "../../button/LoginAndSign";
import ReferralClipboard from "../ReferralComponent/ReferralCode";
import CardDataStats from "./CardDataStats";
import { RiMedal2Line } from "react-icons/ri";
import { useSelector, useDispatch } from "react-redux";
import { getReferrals } from "../../../features/auth/authSlice";
import ReferalInvite from '../ReferralComponent/ReferalInvite'
import ViewTopReferral from '../ReferralComponent/ViewTopReferral'
import ReferalLink from "../ReferralComponent/ReferalLink";
import ReferralCode from "../ReferralComponent/ReferralCode";


const data = [
  { id: "42****24", amount: "5.86810494 BHD" },
  { id: "42****24", amount: "5.86810494 BHD" },
  { id: "42****24", amount: "5.86810494 BHD" },
  { id: "42****24", amount: "5.86810494 BHD" },
  { id: "42****24", amount: "5.86810494 BHD" },
  { id: "42****24", amount: "5.86810494 BHD" },
  { id: "42****24", amount: "5.86810494 BHD" },
  { id: "42****24", amount: "5.86810494 BHD" },
  { id: "42****24", amount: "5.86810494 BHD" },
  { id: "42****24", amount: "5.86810494 BHD" },
  { id: "42****24", amount: "5.86810494 BHD" },
  { id: "42****24", amount: "5.86810494 BHD" },
];

function Referral() {
  const dispatch = useDispatch();
  const [modal, setModal] = useState(false);
  const [accountRef, setAccountRef] = useState([]);
  const [refCount, setRefCount] = useState(0);
  const [logedUser, setLogedUser] = useState({});
  const [inviteModal, setInviteModal] = useState(false);


  const { users, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );
  console.log(users, isLoading, isError, isSuccess, message)
  useEffect(() => {

    debugger
    if (isSuccess && users) {
      debugger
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
    <div className="flex flex-col justify-center items-center gap-10 ">
      <div
        className={`lg:h-[410px]  w-full hidden  lg:flex  justify-center items-center`}
        style={{
          backgroundImage: `url(${Bgreferal})`,
          backgroundSize: "100% ",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "cover",
        }}
      >
        <div className="flex justify-between  p-10 ">
          <div className="lg:w-[50%]  mx-[2.5rem] 2xl:px-10 flex-col justify-center items-center">
            <h1 className="text-white text-6xl font-semibold">
              Get more advantage for Trading.
            </h1>
          </div>
          <div className=" lg:w-[50%]  p-10  rounded-lg bg-black flex items-center justify-center  ">
            <div className="flex flex-col gap-3  w-full">
              {/* <ReferralClipboard text={JSON.parse(localStorage.getItem('user'))?.referralCode} onClick /> */}
              <ReferralCode
                text={`https://aurummt.com/Register/${JSON.parse(localStorage.getItem("user"))?.referralCode} `}
                Value={`https://aurummt.com/Register/${JSON.parse(localStorage.getItem("user"))?.referralCode} `}
                placeholder='Referral-ID'
              />
              <ReferalLink
                text={`https://aurummt.com/Register/${JSON.parse(localStorage.getItem("user"))?.referralCode} `}
                Value={`https://aurummt.com/Register/${JSON.parse(localStorage.getItem("user"))?.referralCode} `}
                placeholder='Referral-Link'
              />

              <LoginAndSign
                Text="Invite Friends"
                onClick={() => setInviteModal(true)}
              />
              <ReferalInvite />

            </div>
          </div>
        </div>
      </div>
      {/*  */}
      <div className="lg:px-[8rem] 2xl:px-[13rem] w-full">
        <div className="flex justify-between items-center  mb-3 px-1">
          <div className="flex gap-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              className="w-10 h-10"
            >
              <path
                d="M12 18a8 8 0 100-16v8l-5.657 5.657A7.975 7.975 0 0012 18z"
                fill="url(#authenticator-google-g_svg__paint0_linear)"
              ></path>
              <path
                d="M12 10l-5.657 5.657A8 8 0 0112 2v8zM13 20h7v2h-7zM4 20h7v2H4z"
                fill="#76808F"
              ></path>
              <defs>
                <linearGradient
                  id="authenticator-google-g_svg__paint0_linear"
                  x1="13.172"
                  y1="18"
                  x2="13.172"
                  y2="2"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0.333" stop-color="#F0B90B"></stop>
                  <stop offset="1" stop-color="#FBDA3C"></stop>
                </linearGradient>
              </defs>
            </svg>
            <h1 className="lg:text-3xl  font-semibold text-white capitalize">
              Overview
            </h1>
          </div>

         
            <button
              className="btn lg:text-md  text-yellow-500 capitalize"
              onClick={() => setModal(true)}
            >
              {" "}
              View Top Referrers
            </button>

          
            <dialog
              id="my_modal_3"
              className={`rounded-lg modal inset-0 z-10 flex 
                    flex-col items-center justify-center  
                    shadow-lg  transform transition-all bg-[#272727] 
                    sm:justify-start ${modal
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 -translate-y-4 sm:translate-y-0"
                } 
                    transition-all duration-300 top-[15%] lg:left-[25%] 2xl:left-[35%]`}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-headline"

            >
              <div className="w-full  transition-all transform sm:max-w-2xl">
                <div className="modal-box rounded-md flex flex-col justify-center items-center">
                  <form method="dialog">
                    <button
                      className="bg-[#444444] p-1 w-8 font-bold rounded-full absolute right-4 top-4"
                      onClick={() => setModal(false)}
                    >
                      ✕
                    </button>
                  </form>
                  <div
                    className={`lg:w-[35rem] lg:h-[15rem] 2xl:h-[17rem]  hidden lg:flex justify-center items-center`}
                    style={{
                      backgroundImage: `url(${bgModel})`,
                      backgroundSize: "100% ",
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "cover",
                    }}
                  >
                    <div className="w-full px-9 mt-2 flex-col justify-center items-center">
                      <h1 className="text-white text-3xl font-semibold mb-3">
                        Ranking List
                      </h1>
                      <h1 className="text-white text-lg ">
                        Over All Ranking on Investment.
                      </h1>
                    </div>
                  </div>
                  <div className="bg-[#1b1b1b] my-5 lg:h-[20rem] 2xl:h-[30rem] w-[90%] -mt-10 rounded-md overflow-y-scroll scrollbar-hide">
                    <ol className="m-5 divide-y divide-gray-700 text-white font-mono">
                      {accountRef?.map((item, index) => (
                        <li key={index} className="py-1">
                          <div className="flex items-center space-x-4 ">
                            <div className="flex-shrink-0">
                              <RiMedal2Line className="w-6 h-6" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p>ID {item._id}</p>
                            </div>
                            <div>{item?.totalReferralsCount ?? 0}</div>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </dialog>
          
         
        </div>
        <div className="rounded-lg  bg-[#272727] grid  lg:w-full p-5 ">
          <div className="flex justify-around items-cente ">
            <CardDataStats UserId="User Id" IdNumber={logedUser?._id} />
            <CardDataStats UserId="Total Referrals" IdNumber={refCount} />
            {/* <CardDataStats UserId="Successful Referrals" IdNumber="0" /> */}
          </div>
          {/* <h1 className="lg:text-md pl-20 text-zinc-400 flex justify-start  items-center capitalize h-10  ">
                        Your account has not been verified yet.{' '} <span className='text-sm ml-5 text-red-600 font-semibold bg-black/80 rounded py-1 px-2'> Rejected</span>
                    </h1> */}
        </div>

        {/* <ViewTopReferral visible /> */}
      </div>
      </div>
   
  );
}

export default Referral;
