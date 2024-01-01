/* eslint-disable react/jsx-no-duplicate-props */
/* eslint-disable jsx-a11y/alt-text */
import React from "react";
import HTD from "./HTD";
import Front from "../../../assets/Front.png";
import Back from "../../../assets/Back.png";
import Large from "../../../assets/large.png";
import Small from "../../../assets/small.png";
import font1 from "../../../assets/font1.png";
import font2 from "../../../assets/font2.png";

function NameAndNumber() {
  return (
    <div className="w-[40%] border shadow-lg rounded-lg px-3">
      <HTD
        heading={"NAMES & NUMBERS"}
        title={"Names & Numbers Tools"}
        description={"Our design professionals will add text for you."}
      />
      {/*  */}

      <hr className="bg-gray-800 my-3" />
      {/*  */}
      <div className="flex align-center justify-between">
        <label className="gap-1 flex text-sm">
          <input type="checkbox" className="" />
          Add Names
        </label>
        <label className="gap-1 flex text-sm">
          <input type="checkbox" className="" />
          Add Numbers
        </label>
      </div>
      {/*  */}
      <div>
        <hr className="bg-gray-800 my-3" />
        <div className="flex justify-between items-center py-1">
          <p className="">Side</p>
          <div className="flex flex-row items-center gap-3">
            <img
              src={Back}
              alt="Front"
              height="25"
              className="border p-[6px] h-7 hover:scale-110 transition-transform duration-200 active:border-blue-500"
            />
            <img
              src={Front}
              alt="Front"
              height="25"
              className="border p-[6px] h-7 hover:scale-110 transition-transform duration-200 active:border-blue-500"
            />
          </div>
        </div>
        <hr className="bg-gray-800 my-3" />

        {/*  */}
      </div>
      <div>
        <div className="flex justify-between items-center py-1">
          <p className="">Size</p>
          <div className="flex flex-row items-center gap-3">
            <img
              src={Large}
              alt="Front"
              height="25"
              className="border p-[6px] h-7 hover:scale-110 transition-transform duration-200 active:border-blue-500"
            />
            <img
              src={Small}
              alt="Front"
              height="25"
              className="border p-[6px] h-7 hover:scale-110 transition-transform duration-200 active:border-blue-500"
            />
          </div>
        </div>
        <hr className="bg-gray-800 my-3" />

        {/*  */}
      </div>
      <div>
        <div className="flex justify-between items-center py-1">
          <p className="">Font</p>
          <div className="flex flex-row items-center gap-3">
            <img
              src={font1}
              alt="Front"
              height="25"
              className="border p-[6px] h-7 hover:scale-110 transition-transform duration-200 active:border-blue-500"
            />
            <img
              src={font2}
              alt="Front"
              height="25"
              className="border p-[6px] h-7 hover:scale-110 transition-transform duration-200 active:border-blue-500"
            />
          </div>
        </div>
        <hr className="bg-gray-800 my-3" />

        {/*  */}
      </div>
      <button
        type="button"
        className="text-white mt-5 w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center mr-2 mb-2"
      >
        Enter Name and Number
      </button>
    </div>
  );
}

export default NameAndNumber;
