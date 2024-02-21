import React, { useEffect, useState } from "react";
import Logo from "../../assets/logo1.png";
// import OnOff from "../../assets/OnOff.svg";
import { Link, useNavigate } from "react-router-dom";
// import { Switch } from "antd";
import useDarkMode from "../../customHook/useDarkMode";
import { TbMenuDeep } from "react-icons/tb";
import { useDispatch, useSelector } from "react-redux";
import { logout, reset } from "./../../features/auth/authSlice";
import { toast } from "react-toastify";
import ProfileDropdown2 from "../ProfileDropdown/ProfileDropdown2";
import { FaUserTie } from "react-icons/fa";
import {
  SwapOutlined, UsergroupAddOutlined, LogoutOutlined, LoginOutlined
} from '@ant-design/icons';
import DashboardMobileNav from "./DashboardMobileNav";
import { CgMenuRight } from "react-icons/cg";

const Navbar = () => {
  const [Isheader, setIsHeader] = useState(false);
  const scrollHeader = () => {
    if (window.scrollY >= 20) {
      setIsHeader(true)
    } else {
      setIsHeader(false)
    }
  }

  useEffect(() => {
    window.addEventListener('scroll', scrollHeader)

    return () => {
      window.addEventListener('scroll', scrollHeader)
    }
  }, [])

  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("user")));
  const [openProfile, setOpenProfile] = useState(false);
  const { textColor, bgColor } = useDarkMode();
  const [isOpen, setIsOpen] = useState(false);
  const [login, setIsLogin] = useState(false);

  const [isOpenMenu, setIsOpenMenu] = useState(false); // Add this line
  const { isSuccess } = useSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(() => {
    if (currentUser?._id) {
      setIsLogin(true)
    } else {
      setIsLogin(false)
    }
    setCurrentUser(JSON.parse(localStorage.getItem("user")))


  }, [isSuccess])
  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };
  const logOut = () => {
    dispatch(logout());
    dispatch(reset());
    localStorage.removeItem("user");
    toast.success("Successfully Logged Out")
    window.location.href = "/"
  };
  return (
    // <div className={Isheader ? " w-full bg-black  z-50 top-0 shadow-lg shadow-yellow-500" : "bg-transparent"}>
      <nav className="shadow-md shadow-bottom lg:px-0 px-2 md:px-4">
        <div className="lg:px-16 2xl:px-32 ">
          <div className="flex justify-between items-center lg:py-0 py-2">
            <div className=" flex justify-center items-center">
              <Link to="/">
                <img src={Logo} alt="Logo" className="w-[100px] h-full" />
              </Link>
            </div>

            <div className="hidden  lg:flex space-x-8 items-end">
              <div className="relative">
                <Link
                  to="/OurEssence"
                  className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm  ${textColor}`}
                >
                  Our Essence
                </Link>
              </div>
              {/* {login && */}
              <Link
                to="/Marketplace"
                className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm ${textColor}`}
              >
                Marketplace
              </Link>
              {/* } */}
              <Link
                to="/Verification"
                className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm ${textColor}`}
              >
                Verification
              </Link>
              <Link
                to="/News"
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
                to="/ReachUs"
                className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm ${textColor}`}
              >
                Reach Us
              </Link>
            </div>
            <div className="hidden lg:flex justify-center gap-5 items-center py-4  lg:w-[16rem] lg:-mr-10 md:mr-0 "
              onMouseEnter={() => setOpenProfile(true)}
              onMouseLeave={() => setOpenProfile(false)}>
              <div className="relative flex items-center gap-4  cursor-pointer "
              >
                <button
                  onClick={toggleNavbar}
                  className="text-[#FEBA12] focus:outline-none">
                  <div className="flex gap-2 py-2 justify-center items-center">
                    <FaUserTie className="w-8 h-8 rounded-full text-white border-2  p-1" />
                  </div>
                </button>
                {/* <span className="top-0 left-7 absolute  w-3.5 h-3.5 bg-green-400 border-2 border-white dark:border-gray-800 rounded-full"></span> */}
                {currentUser &&
                  <div className="font-medium text-white">
                    <div className="uppercase">{currentUser.firstName} {currentUser.lastName}</div>
                    <div className="text-sm text-gray-500 ">{currentUser.email}</div>
                  </div>}
              </div>
              {

                openProfile && (<ProfileDropdown2 login={login} />)
              }
            </div>

            <button
              onClick={toggleNavbar}
              className="text-[#FEBA12] focus:outline-none lg:hidden ">
              <div className="flex gap-2 py-2 justify-center items-center">
                <TbMenuDeep className="text-yellow-500 w-7 h-7 lg:hidden" />
              </div>
            </button>

          </div>
          {/* Mobile menu start*/}

          {isOpen && (
            <div className="absolute bg-[#1B1B1B]  shadow-lg -ml-2 md:-ml-4 z-50 w-full ">
              <div className="lg:hidden p-3 ">

                {login &&
                  <div className="flex gap-2 py-2 justify-between items-center">
                    <div className="flex gap-2 justify-center items-center ">
                      <FaUserTie className="w-8 h-8 rounded-full text-white border-2  p-1" />
                      <p>
                        {currentUser && <div className="font-sm text-white text-start">
                          <div className="uppercase">{currentUser.firstName} {currentUser.lastName}</div>
                          {/* <div className="text-sm text-gray-500 ">{currentUser.email}</div> */}
                        </div>
                        }
                      </p>
                    </div>
                    <CgMenuRight className="text-yellow-500 w-7 h-7 lg:hidden" onClick={() => setIsOpenMenu(!isOpenMenu)} />
                  </div>
                }

                {isOpenMenu &&
                  <div className="h-[21rem] shadow-md ">
                    <DashboardMobileNav login={login} isOpen={isOpen} setIsOpen={setIsOpen} />
                  </div>
                }

                <hr className="border-gray-700 my-2" />
                <div className="ps-5">
                  <Link
                    to="/OurEssence"
                    onClick={() => setIsOpen(!isOpen)}
                    className="block text-white hover:text-[#FEBA12] py-2"
                  >
                    Our Essence
                  </Link>

                  <Link
                    to="/Marketplace"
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
                    to="/News"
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
                    to="/ReachUs"
                    onClick={() => setIsOpen(!isOpen)}
                    className="block text-white hover:text-[#FEBA12] py-2"
                  >
                    Reach Us
                  </Link>
                </div>
                {/* <div className="flex justify-around md:hidden py-3" onClick={() => setIsOpen(!isOpen)}>
       
                {login ? (
                  <div onClick={logOut} >
                    <LogoutAndLogin text=" Logout" />
                  </div>
                ) : (
                  <LogoutAndLogin PageLink="/Login" text="Login" />
                )}


                <LoginAndSell name="Sell" bgColor="#FEBA12" textColor="#262626" PageLink="/SellItem" />

              </div> */}
                <hr className="border-gray-700 my-2" />
                <div className=" text-white text-md ps-3">
                  {login &&
                    <Link to="/SellItem"
                      onClick={() => setIsOpen(!isOpen)}
                      className="flex py-2 items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-yellow-500"
                    >
                      <div className="mr-3">
                        <SwapOutlined className="w-6 h-6" />
                      </div>
                      Sell
                    </Link>}
                  <Link to="/SignUp"
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex py-2 items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-yellow-500"
                  >
                    <div className="mr-3">
                      <UsergroupAddOutlined className="w-6 h-6" />
                    </div>
                    SignUp
                  </Link>
                </div>
                <hr className="border-gray-700 my-3" />
                <div onClick={() => setIsOpen(!isOpen)} className="pb-2 ps-3 text-white text-md ">
                  {localStorage.getItem("user") ? (
                    <div onClick={logOut} >
                      <Link
                        to="#"
                        className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-red-600"
                      >
                        <div className="mr-3 text-red-600">
                          <LogoutOutlined className="w-6 h-6" />
                        </div>
                        Logout
                      </Link>

                    </div>
                  ) : (
                    <Link to="/Login"
                      onClick={() => setIsOpen(!isOpen)}
                      className="flex items-center transform transition-colors duration-200 border-r-4 border-transparent hover:border-red-600">
                      <div className="mr-3 text-yellow-600">
                        <LoginOutlined className="w-6 h-6" />
                      </div>
                      Login
                    </Link>
                  )}
                </div>



              </div>
            </div>
          )}
          {/* Mobile menu  end*/}
        </div>
      </nav >

  );
};

export default Navbar;
