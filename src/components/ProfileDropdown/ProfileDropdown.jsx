import React, { useState } from 'react'
import LoginAndSell from '../button/LoginAndSell'
import LogoutAndLogin from '../button/LogoutAndLogin'
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout, reset } from "../../features/auth/authSlice";
import { toast } from "react-toastify";
import './index.css'
import Profile from '../../assets/Profile.png'

function ProfileDropdown() {


    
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
        <div>
            <ul className=" absolute  z-50 flex p-5 bg-black/90 w-48 flex-col justify-around items-center gap-5 ml-[-10rem]  mt-10 rounded-b">
                <li className="">
                    <LogoutAndLogin PageLink="/KYC" text="KYC" />
                </li>
                <li className="">
                    {localStorage.getItem("user") ? (
                        <div onClick={logOut} >
                            <LogoutAndLogin text=" Logout" />
                        </div>
                    ) : (
                        <LogoutAndLogin PageLink="/Login" text="Login" />
                    )}
                </li>
                <li className="">
                    <LoginAndSell
                        name="Sell"
                        bgColor="#FEBA12"
                        textColor="#262626"
                        PageLink="/SellItem" />
                </li>

            </ul>
        </div>

    )
}

export default ProfileDropdown