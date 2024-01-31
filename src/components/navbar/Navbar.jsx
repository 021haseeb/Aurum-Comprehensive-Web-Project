import React, { useEffect, useState } from "react";
import Logo from "../../assets/logo1.png";
// import OnOff from "../../assets/OnOff.svg";
import { Link, useNavigate } from "react-router-dom";
// import { Switch } from "antd";
import useDarkMode from "../../customHook/useDarkMode";
import LoginAndSell from "../button/LoginAndSell";
import LogoutAndLogin from "../button/LogoutAndLogin";
import { useDispatch, useSelector } from "react-redux";
import { logout, reset } from "./../../features/auth/authSlice";
import { toast } from "react-toastify";
import ProfileDropdown from "../ProfileDropdown/ProfileDropdown";
import Profile from '../../assets/Profile.png'

const Navbar = () => {
  const [openProfile, setOpenProfile] = useState(false);
  const { textColor, bgColor } = useDarkMode();
  const [isOpen, setIsOpen] = useState(false);
  const [login, setIsLogin] = useState(false);
  const { isSuccess } = useSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    if (isSuccess) {
      setIsLogin(true)
    } else {
      setIsLogin(false)
    }


  }, [isSuccess])
  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };
  const logOut = () => {
    dispatch(logout());
    dispatch(reset());
    navigate("/");
    localStorage.removeItem("user");
    toast.success("Successfully Logout")
  };
  return (
    <nav className={`shadow-md shadow-bottom lg:px-0 px-4  ${bgColor}`}>
      <div className="lg:px-16 2xl:px-32 ">
        <div className="flex justify-between items-center lg:py-0 py-3">
          <div className="">
            <Link to="/">
              <img src={Logo} alt="Logo" className="w-[125px] h-full" />
            </Link>
          </div>

          <div className="hidden lg:flex space-x-8 items-center">
            <div className="relative">
              {/* <Link
                to="/"
                className={`block text hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg relative lg:text-sm  ${textColor} `}
              >
                Home
              </Link> */}
              <Link
                to="/AboutUs"
                className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm  ${textColor}`}
              >
                Our Essence
              </Link>
            </div>
            <Link
              to="/Trade"
              className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm ${textColor}`}
            >
              Marketplace
            </Link>
            <Link
              to="/Verification"
              className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm ${textColor}`}
            >
              Verification
            </Link>
            <Link
              to="/blog"
              className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm ${textColor}`}
            >
              News
            </Link>

            <Link
              to="https://storage.net-fs.com/hosting/6160920/57/"
              className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm ${textColor}`}
              target="_blank">
              Virtual Tour
            </Link>
            <Link
              to="/ContactUs"
              className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm ${textColor}`}
            >
              Reach Us
            </Link>
          </div>
          <div className="hidden md:flex justify-center gap-5 items-center ">
            {/* {localStorage.getItem("user") ? (
              <div onClick={logOut} >
                <LogoutAndLogin text=" Logout" />
              </div>
            ) : (
              <LogoutAndLogin PageLink="/Login" text="Login" />
            )} */}
            {/* <LoginAndSell name="Sell" bgColor="#FEBA12" textColor="#262626" PageLink="/SellItem" /> */}
            {/* <img
              src={OnOff}
              alt="profile"
              className="w-[40px] h-[40px] bg-gray-600 rounded-full cursor-pointer"
              // onClick={toggleMode}
            /> */}
            <button className=" rounded flex items-center cursor-pointer" onClick={() => setOpenProfile
              ((prev) => !prev)}>
              <img
                src={Profile}
                alt="profile"
                className="w-[40px] h-[40px] rounded-full"
              />
              <svg className="fill-yellow-500 ml-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" /> </svg>
            </button>
            {
              openProfile && (<ProfileDropdown />)
            }

          </div>
          <div className="lg:hidden">
            <button
              onClick={toggleNavbar}
              className="text-[#FEBA12] focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M4 6h16M4 12h16m-7 6h7"></path>
              </svg>
            </button>
          </div>
        </div>
        {/* Mobile menu start*/}
        {isOpen && (
          <div className="absolute bg-[#121212] -ml-4 z-50 w-full">
            <div className="lg:hidden p-3 ">
              <Link
                to="/AboutUs"
                onClick={() => setIsOpen(!isOpen)}
                className="block text-white hover:text-[#FEBA12] py-2"
              >
                Our Essence
              </Link>

              <Link
                to="/Trade"
                onClick={() => setIsOpen(!isOpen)}
                className="block text-white hover:text-[#FEBA12] py-2"
              >
                Marketplace
              </Link>
              <Link
                to="/Verification"
                onClick={() => setIsOpen(!isOpen)}
                className="block text-white hover:text-[#FEBA12] py-2"
              >
                Verification
              </Link>
              <Link
                to="/blog"
                onClick={() => setIsOpen(!isOpen)}
                className="block text-white hover:text-[#FEBA12] py-2"
              >
                News
              </Link>
              <Link
                to="https://storage.net-fs.com/hosting/6160920/57/"
                className={`block  hover:text-[#FEBA12] hover:font-bold py-2 2xl:text-lg lg:text-sm ${textColor}`}
                target="_blank">
                Virtual Tour
              </Link>
              <Link
                to="/ContactUs"
                onClick={() => setIsOpen(!isOpen)}
                className="block text-white hover:text-[#FEBA12] py-2"
              >
                Reach Us
              </Link>
              <div className="flex justify-around md:hidden py-3" onClick={() => setIsOpen(!isOpen)}>
                {/* {localStorage.getItem("user") ? ( */}
                {login ? (
                  <div onClick={logOut} >
                    <LogoutAndLogin text=" Logout" />
                  </div>
                ) : (
                  <LogoutAndLogin PageLink="/Login" text="Login" />
                )}


                <LoginAndSell name="Sell" bgColor="#FEBA12" textColor="#262626" PageLink="/SellItem" />
              </div>

            </div>
          </div>
        )}
        {/* Mobile menu  end*/}
      </div>
    </nav>
  );
};

export default Navbar;
