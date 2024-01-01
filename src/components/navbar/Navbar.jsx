import React, { useState } from "react";
import Logo from "../../assets/logo1.png"; 
import OnOff from "../../assets/OnOff.svg";
import { Link } from "react-router-dom";
// import { Switch } from "antd";
import useDarkMode from "../../customHook/useDarkMode";
const Navbar = () => {
  const { toggleMode, textColor, bgColor } = useDarkMode();
  const [isOpen, setIsOpen] = useState(false);
  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className={`shadow-md shadow-bottom lg:px-0 px-4  ${bgColor}`}>
      <div className="lg:px-20 2xl:px-32 ">
        <div className="flex justify-between items-center lg:py-0 py-3">
          <div className=" ">
            <Link to="/">
              <img src={Logo} alt="Logo" className="w-[125px] h-full" />
            </Link>
          </div>

          <div className="hidden md:flex space-x-8 items-center">
            <div className="relative">
              <Link
                to="/"
                className={`block text hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg relative lg:text-sm ${textColor} `}
              >
                Home
              </Link>
            </div>

            <Link
              to="/AboutUs"
              className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm  ${textColor}`}
            >
              About Us
            </Link>
              <Link
              to="/#"
              className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm ${textColor}`}
            >
              Why Us
            </Link>
            <Link
              to="/Trade"
              className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm ${textColor}`}
            >
              Trade
            </Link>
            <Link
              to="/Verification"
              className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm ${textColor}`}
            >
              Verification
            </Link>
            <Link
              to="/ContactUs"
              className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm ${textColor}`}
            >
              Contact Us
            </Link>
            <Link
              to="/blog"
              className={`block  hover:text-[#FEBA12] hover:font-bold py-7 2xl:text-lg lg:text-sm ${textColor}`}
            >
              Blog
            </Link>
          </div>
          <div className="hidden md:flex justify-center gap-10 items-center">
            <Link to="/Login">
              <button
                className="bg-[#171717] 
                text-[#818181]
                border-2
                font-semibold
                border-[#818181]
                2xl:text-lg rounded-3xl h-[40px] 
                w-[110px] 
                flex
                justify-center 
                items-center hover:scale-105 duration-300 focus:text-[#FEBA12] focus:border-[#FEBA12]"
              >
                Login
              </button>
            </Link>
            <Link to="/SellItem">
              <button
                className="bg-[#FEBA12] 
                text-[#262626]
                font-semibold
                2xl:text-lg rounded-3xl h-[40px] 
                w-[110px] 
                flex
                justify-center 
                items-center hover:scale-105 duration-300 focus:shadow-[#FEBA12]/30 shadow-lg"
              >
                Sell
              </button>
            </Link>

            <Link to="/">
              <img
                src={OnOff}
                alt="Logo"
                className="w-[36px] h-[36px]"
                onClick={toggleMode}
              />
            </Link>
          </div>
          <div className="md:hidden">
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
        {/* Mobile menu */}
        {isOpen && (
          <div className="absolute bg-[#121212] -ml-4 z-10 w-full">
            <div className="md:hidden p-3 ">
              <Link
                to="/"
                onClick={()=>setIsOpen(!isOpen)}
                className="block text-white hover:text-[#FEBA12] py-2">
                Home
              </Link>
              <Link to="/AboutUs" 
              onClick={()=>setIsOpen(!isOpen)}
              className="block text-white hover:text-[#FEBA12] py-2">
                About Us
              </Link>
              <Link to="/#" 
              onClick={()=>setIsOpen(!isOpen)} 
              className="block text-white hover:text-[#FEBA12] py-2">
                why Us
              </Link>
              <Link to="/Trade" 
               onClick={()=>setIsOpen(!isOpen)}
              className="block text-white hover:text-[#FEBA12] py-2">
                Trade 
              </Link>
              <Link
                to="/Verification"
                onClick={()=>setIsOpen(!isOpen)}
                className="block text-white hover:text-[#FEBA12] py-2">
                Verification
              </Link>
              <Link
                to="/ContactUs"
                onClick={()=>setIsOpen(!isOpen)}
                className="block text-white hover:text-[#FEBA12] py-2">
                Contact Us
              </Link>
              <Link
                to="/blog"
                onClick={()=>setIsOpen(!isOpen)}
                className="block text-white hover:text-[#FEBA12] py-2">
                Blog
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
