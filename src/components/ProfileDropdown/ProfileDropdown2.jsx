import React from 'react';
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout, reset } from "../../features/auth/authSlice";
import { toast } from "react-toastify";
import './index.css'
import { UserOutlined, SettingOutlined, LogoutOutlined, DeploymentUnitOutlined, InsuranceOutlined, LoginOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import OnOff from "../../assets/OnOff.svg";

function ProfileDropdown2() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const logOut = () => {
        dispatch(logout());
        dispatch(reset());
        navigate("/");
        localStorage.removeItem("user");
        toast.success("Successfully Logout")
    };

    return (

        <div className="z-50 bg-yellow-500 h-1 w-60  shadow flex justify-center items-cente absolute mt-20 lg:mr-10">
            <div className="absolute w-60 px-5 py-3 bg-[#1B1B1B]  rounded-b-xl shadow mt-1">
                <ul className="space-y-3 text-white">
                    <li className="font-medium">
                        <Link to="/KYC"
                            className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-yellow-500"
                        >
                            <div className="mr-3">
                                <InsuranceOutlined className="w-6 h-6" />
                            </div>
                            KYC
                        </Link>
                    </li>
                    <li className="font-medium">
                        <Link to="/SellItem"
                            className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-yellow-500"
                        >
                            <div className="mr-3">
                                <DeploymentUnitOutlined className="w-6 h-6" />
                            </div>
                            Sell
                        </Link>
                    </li>
                    <li className="font-medium">
                        <Link to="#"
                            className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-yellow-500"
                        >
                            <div className="mr-3">
                                <UserOutlined className="w-6 h-6" />
                            </div>
                            Account
                        </Link>
                    </li>
                    <li className="font-medium">
                        <Link to="#"
                            className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-yellow-500"
                        >
                            <div className="mr-3">
                                <SettingOutlined className="w-6 h-6" />
                            </div>
                            Setting
                        </Link>
                    </li>
                    <li className="font-medium">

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
                    </li>
                    <hr className="dark:border-gray-700" />
                    {/*  */}

                    <div>
                        {localStorage.getItem("user") ? (
                            <div onClick={logOut}>
                                <li className="font-medium">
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
                    </div>
                </ul>
            </div>

        </div>


    );
};



export default ProfileDropdown2