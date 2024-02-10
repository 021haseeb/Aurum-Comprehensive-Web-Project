// import React, { useState } from 'react'
// import bgModel from "../../../assets/bg-Model.png";
// import { RiMedal2Line } from "react-icons/ri";
// import Bgreferal from "../../../assets/Bgreferal.png";
// import bgModel from "../../../assets/bg-Model.png";
// import LoginAndSign from "../../button/LoginAndSign";
// import ReferralClipboard from "../ReferralComponent/ReferralClipboard";
// import CardDataStats from "./CardDataStats";
// import { RiMedal2Line } from "react-icons/ri";
// import { useSelector, useDispatch } from "react-redux";
// import { getReferrals } from "../../../features/auth/authSlice";

// const dispatch = useDispatch();
// const [modal, setModal] = useState(false);
// const [accountRef, setAccountRef] = useState([]);
// const [refCount, setRefCount] = useState(0);
// const [logedUser, setLogedUser] = useState({});
// const [inviteModal, setInviteModal] = useState(false);


// const { users, isLoading, isError, isSuccess, message } = useSelector(
//   (state) => state.auth
// );
// console.log(users, isLoading, isError, isSuccess, message)
// useEffect(() => {

//   debugger
//   if (isSuccess && users) {
//     debugger
//     setAccountRef(users.referrals)
//     setRefCount(users.totalReferralsCount)
//   }

// }, [dispatch, users, isLoading, isError, isSuccess, message])
// useEffect(() => {
//   setLogedUser(JSON.parse(localStorage.getItem('user')))
//   var currentUser = JSON.parse(localStorage.getItem('user'))?._id
//   if (currentUser && !users.length) {
//     var filter = {
//       userId: currentUser
//     }
//     dispatch(getReferrals(filter));
//   }
// }, [])

// function ViewTopReferral({ visible }) {
//     const [modal, setModal] = useState(false);

//     if (!visible) return null;



//     return (
//         <div className='fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm z-50'>
//             <dialog id="my_modal_3" className={` rounded-lg modal inset-0 z-10 flex 
//                 flex-col items-center justify-center  
//                 shadow-lg  transform transition-all bg-[#272727] 
//                 sm:justify-start
//                 ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 sm:translate-y-0'} 
//                 transition-all duration-300 lg:top-[10%] 2xl:top-[15%] lg:left-[20%] 2xl:left-[30%]`}
//                 role="dialog"
//                 aria-modal="true"
//                 aria-labelledby="modal-headline">
//                 <div className="w-full  transition-all transform sm:max-w-2xl">
//                     <div className="modal-box rounded-md flex flex-col justify-center items-center">
//                         <form method="dialog">
//                             <button className="bg-[#444444] p-1 w-8 font-bold rounded-full absolute right-4 top-4" onClick={() => setModal(false)}>✕</button>
//                         </form>
//                         <div className={`lg:w-[35rem] lg:h-[15rem] hidden lg:flex justify-center items-center`}
//                             style={{
//                                 backgroundImage: `url(${bgModel})`,
//                                 backgroundSize: '100% ',
//                                 backgroundRepeat: "no-repeat",
//                                 backgroundPosition: "cover",
//                             }}>
//                             <div className="w-full px-9 mt-2 flex-col justify-center items-center">
//                                 <h1 className='text-white text-3xl font-semibold mb-3'>Ranking List</h1>
//                                 <h1 className='text-white text-lg '>Ranking data from the past 24 hours.</h1>
//                             </div>
//                         </div>
//                         {/* data */}
//                         <div className='bg-[#1b1b1b] my-5 lg:h-[22rem] 2xl:h-[30rem] w-[90%] -mt-10 rounded-md overflow-y-scroll scrollbar-hide'>
//                             <ol className="m-5 divide-y divide-gray-700 text-white font-mono">
//                                 {accountRef?.map((item, index) => (
//                                     <li key={index} className="py-1">
//                                         <div className="flex items-center space-x-4 ">
//                                             <div className="flex-shrink-0">
//                                                 <RiMedal2Line className="w-6 h-6" />
//                                             </div>
//                                             <div className="flex-1 min-w-0">
//                                                 <p>ID {item._id}</p>
//                                             </div>
//                                             <div>{item?.totalReferralsCount ?? 0}</div>
//                                         </div>
//                                     </li>
//                                 ))}
//                             </ol>
//                         </div>
//                         {/* data */}
//                     </div>
//                 </div>
//             </dialog>
//         </div>
//     )
// }

// export default ViewTopReferral