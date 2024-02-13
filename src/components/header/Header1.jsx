import React from "react";

function Header1() {
  return (
    <div className="flex lg:px-8  bg-[#272727] border-b-1 h-[52px] justify-center items-center">
      <div className="flex items-center justify-center gap-5">
        {/* <span className="bg-[#0EB415] text-white text-sm rounded-xl h-[25px] 
        w-[150px] flex justify-center items-center hover:scale-105 duration-300">Coming Soon</span> */}
        <span className="text-white text-[14px] cursor-pointer">
          Desktop friendly - Mobile Version coming soon !
        </span>
      </div>

    </div>
  );
}

export default Header1;
