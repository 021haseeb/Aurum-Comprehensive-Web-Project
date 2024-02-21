import React from "react";
import { environment } from './../../appConsts'
function Header1() {
  return (
    <div className="flex lg:px-8  bg-[#272727] border-b-1 h-[52px] justify-center items-center">
      <div className="flex items-center justify-center gap-5">
        {/* <span className="bg-[#0EB415] text-white text-sm rounded-xl h-[25px] 
        w-[150px] flex justify-center items-center hover:scale-105 duration-300">Coming Soon</span> */}
        <span className="text-white text-xs md:text-sm cursor-pointer">
          Desktop friendly - Mobile Version coming soon ! {environment === "Testing" ? "Testing" : ""}
        </span>
      </div>

    </div>
  );
}

export default Header1;
