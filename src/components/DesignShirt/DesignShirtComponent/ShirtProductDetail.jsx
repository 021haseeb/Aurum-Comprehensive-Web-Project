import React from "react";
import DTshirt from "../../../assets/DTshirt.png";
import HTD from "./HTD";

function ShirtProductDetail() {
  return (
    <div className="w-[40%] border shadow-lg rounded-lg px-3">
      <HTD
        heading={" Products"}
        title={"Manage Your Products"}
        description={"You can select multiple products and colors."}
      />

      <hr className="bg-gray-800 my-5" />
      <div className="h-[10rem] bg-[#f5f8f8] rounded-lg drop-shadow-md ">
        <p className=" text-sm font-medium p-2">Selected Product Name.</p>
        <div className="flex px-2 gap-2 py-2">
          <div className="h-[5rem] w-[5rem] border rounded-lg border-blue-500">
            <img src={DTshirt} alt="" className="h-[4.5rem] w-[4.5rem] px-1 " />
            <p className="text-blue-500 text-xs capitalize mt-3">Products</p>
          </div>
          <div className="h-[5rem] w-[5rem] border rounded-lg border-blue-500">
            <img src={DTshirt} alt="" className="h-[4.5rem] w-[4.5rem] px-1 " />
            <p className="text-blue-500 text-xs capitalize mt-3">Products</p>
          </div>
          <div className="h-[5rem] w-[5rem] border rounded-lg border-blue-500">
            <img src={DTshirt} alt="" className="h-[4.5rem] w-[4.5rem] px-1" />
            <p className="text-blue-500 text-xs capitalize mt-3">Products</p>
          </div>
        </div>
      </div>
      <button
        type="button"
        className="text-white mt-5 w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2"
      >
        Add Products
      </button>
    </div>
  );
}

export default ShirtProductDetail;
