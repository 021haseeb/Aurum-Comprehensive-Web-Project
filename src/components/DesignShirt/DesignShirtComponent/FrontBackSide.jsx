/* eslint-disable jsx-a11y/img-redundant-alt */
import React from "react";
import DTshirt from "../../../assets/DTshirt.png";

function FrontBackSide() {
  return (
    <div className="flex flex-col w-[10%] shadow-lg p-2 border">
      <div className="h-[6rem] w-[5rem] p-1 border rounded-md border-blue-500 mb-10">
        <img src={DTshirt} alt="Product image" />
        <p className="text-black text-center text-xs uppercase mt-4 hover:border-b-4 hover:border-blue-500">
          Front
        </p>
      </div>
      <div className="h-[6rem] w-[5rem] p-1 border rounded-md border-blue-500 mb-2">
        <img src={DTshirt} alt="Product image" className="" />
        <p className="text-black text-center text-xs uppercase mt-4 hover:border-b-4 hover:border-blue-500">
          Back
        </p>
      </div>
    </div>
  );
}

export default FrontBackSide;
