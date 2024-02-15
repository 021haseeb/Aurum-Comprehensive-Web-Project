import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout, reset } from "../../features/auth/authSlice";
import { toast } from "react-toastify";
// import './index.css'
import {
    UserOutlined, DeploymentUnitOutlined, OrderedListOutlined,
    FileProtectOutlined, UserAddOutlined, RetweetOutlined
} from '@ant-design/icons';

import { Link } from 'react-router-dom';

function DashboardMobileNav({ login, isOpen, setIsOpen }) {

    const [profile, setProfile] = useState({});
    useEffect(() => {
        setProfile(JSON.parse(localStorage.getItem('user')))

    }, [])
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const logOut = () => {
        dispatch(logout());
        dispatch(reset());

        localStorage.removeItem("user");
        toast.success("Successfully Logged Out")
        window.location.href = "/"
    };
    const [isOpenDashMenu, setIsOpenDashMenu] = useState(false);
    // debugger
    // console.log(isOpenDashMenu)

    return (
        <>
            {isOpen && (<div className=''>
                <div className=" bg-yellow-500 h-1 w-[93%] ml-1 md:ml-2 shadow flex justify-center absolute ">
                    <div className="absolute  w-full px-5 py-3 bg-[#1B1B1B] border border-gray-800  rounded-b-xl shadow mt-1">
                        <ul className="space-y-3 text-white">
                            {login &&
                                <>
                                    <div className='w-full flex justify-between items-center gap-1 my-4'>
                                        <button className='border-yellow-500 border-2 rounded-full  flex justify-center items-center p-2'>
                                            <FileProtectOutlined className="" />
                                            {profile.kycVerified === "Verified" && <p className='text-sm text-green-500'>{profile.kycVerified}</p>}
                                            {profile.kycVerified === "Rejected" && <p className='text-sm text-red-500'>{profile.kycVerified}</p>}
                                            {profile.kycVerified === "in Review" && <p className='text-sm text-orange-500'>{profile.kycVerified}</p>}

                                        </button>
                                        {/* <button className='bg-gray-700 text-white rounded-full  flex justify-center items-center px-2 py-1'>
                                    <InsuranceOutlined className="w-5 h-5" />
                                    <p className='text-sm'>User</p>
                                </button> */}
                                    </div>
                                    <hr className="border-gray-700 mb-2" />
                                    {/* <li className="font-medium" onClick={() => setIsOpenDashMenu(!isOpenDashMenu)}>
                                    <Link to="/SellItem"
                                        className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-yellow-500"
                                    >
                                        <div className="mr-3">
                                            <SwapOutlined className="w-6 h-6" />
                                        </div>
                                        Sell
                                    </Link>
                                </li> */}
                                    <li className="font-medium " onClick={() => setIsOpen(!isOpen)}>
                                        <Link to="/DashboadProfile"
                                            className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-yellow-500"
                                        >
                                            <div className="mr-3">
                                                <UserOutlined className="w-6 h-6" />
                                            </div>
                                            Dashboard
                                        </Link>
                                    </li>
                                    <li className="font-medium" onClick={() => setIsOpen(!isOpen)}>
                                        <Link to="#"
                                            className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-yellow-500"
                                        >
                                            <div className="mr-3">
                                                <DeploymentUnitOutlined className="w-6 h-6" />
                                            </div>
                                            Assets
                                        </Link>
                                    </li>
                                    <li className="font-medium" onClick={() => setIsOpen(!isOpen)}>
                                        <Link to="/OrderHistory"
                                            className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-yellow-500"
                                        >
                                            <div className="mr-3">
                                                <OrderedListOutlined className="w-6 h-6" />
                                            </div>
                                            Orders
                                        </Link>
                                    </li>
                                    <li className="font-medium" onClick={() => setIsOpen(!isOpen)}>
                                        <Link to="/Identification"
                                            className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-yellow-500"
                                        >
                                            <div className="mr-3">
                                                <UserAddOutlined className="w-6 h-6" />
                                            </div>
                                            Account
                                        </Link>
                                    </li>
                                    <li className="font-medium" onClick={() => setIsOpen(!isOpen)}>
                                        <Link to="/Referral"
                                            className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-yellow-500"
                                        >
                                            <div className="mr-3">
                                                <RetweetOutlined className="w-6 h-6" />
                                            </div>
                                            Referral
                                        </Link>
                                    </li>
                                </>

                            }
                            {/* <li className="font-medium">

                        <Link to="#"
                            className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-yellow-500"
                        >
                            <div className="mr-3">
                                <img
                                    src={OnOff}
                                    alt="profile"
                                    className="w-6 rounded-full cursor-pointer"
                                // onClick={toggleMode}
                                />
                            </div>
                            Theme
                        </Link>
                    </li> */}
                            {/* <li className="font-medium" onClick={() => setIsOpen(!isOpen)}>
                            <Link to="/SignUp"
                                className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-yellow-500"
                            >
                                <div className="mr-3">
                                    <UsergroupAddOutlined className="w-6 h-6" />
                                </div>
                                SignUp
                            </Link>
                        </li> */}
                            {/* <hr className="dark:border-gray-700" /> */}
                            {/*  */}

                            {/* <div>
                            {localStorage.getItem("user") ? (
                                <div onClick={logOut}>
                                    <li className="font-medium" onClick={() => setIsOpen(!isOpen)}>
                                        <Link
                                            to="#"
                                            className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-red-600"
                                        >
                                            <div className="mr-3 text-red-600">
                                                <LogoutOutlined className="w-6 h-6" />
                                            </div>
                                            Logout
                                        </Link>
                                    </li>
                                </div>
                            ) : (
                                <Link to="/Login" className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-red-600">
                                    <div className="mr-3 text-yellow-600">
                                        <LoginOutlined className="w-6 h-6" />
                                    </div>
                                    Login
                                </Link>
                            )}

                        </div> */}
                        </ul>
                    </div>

                </div >
            </div >)}
        </>
    )
}

export default DashboardMobileNav