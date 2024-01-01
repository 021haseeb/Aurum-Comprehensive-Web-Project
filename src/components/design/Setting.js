import React from "react";
const urlImgBase =
  "https://res.cloudinary.com/dkkgmzpqd/image/upload/v1545217305/T-shirt%20Images/";
const Setting = ({
  color,
  handleUploadChange,
  textSize,
  textColor,
  topRightText,
  topLeftText,
  centerText,
  bottomRightText,
  bottomLeftText,
  saveDesign,
}) => {
  return (
    <div className="relative container border-2">
      <h3 className=" text-start text-4xl py-3  font-semibold">
        Customize Your Fit
      </h3>
      <h4 className="text-lg pb-5 text-start font-semibold">
        Change T-shirt Color
      </h4>
      <div className="cursor-pointer pb-2 relative flex flex-row gap-5 w-[15%] h-[15%]">
        <img
          onClick={color}
          src={`${urlImgBase}white.png`}
          alt="white"
          id="white"
        />
        <img
          onClick={color}
          src={`${urlImgBase}black.png`}
          alt="black"
          id="black"
        />
        <img
          onClick={color}
          src={`${urlImgBase}grey.png`}
          alt="grey"
          id="grey"
        />
        <img
          onClick={color}
          src={`${urlImgBase}blue.png`}
          alt="blue"
          id="blue"
        />
        <img onClick={color} src={`${urlImgBase}red.png`} alt="red" id="red" />
      </div>
      <hr />
      {/*  */}
      <h4 className="py-2 text-start text-lg font-semibold">Write Text</h4>
      <div className="grid grid-cols-2 gap-4">
        <div className="relative z-0">
          <input
            onChange={topRightText}
            type="text"
            id="floating_standard"
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" "
          />
          <label
            htmlFor="floating_standard"
            className="absolute text-sm text-start text-gray-500  duration-300 transform -translate-y-6  top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus: peer-focus:-translate-y-6"
          >
            Top Right
          </label>
        </div>
        <div className="relative z-0">
          <input
            onChange={topLeftText}
            type="text"
            id="floating_standard"
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" "
          />
          <label
            htmlFor="floating_standard"
            className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6  top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus: peer-focus:-translate-y-6"
          >
            Top Left
          </label>
        </div>
        <div className="relative z-0">
          <input
            onChange={centerText}
            type="text"
            id="floating_standard"
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" "
          />
          <label
            htmlFor="floating_standard"
            className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6  top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus: peer-focus:-translate-y-6"
          >
            Center
          </label>
        </div>
        <div className="relative z-0">
          <input
            onChange={bottomRightText}
            type="text"
            id="floating_standard"
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" "
          />
          <label
            htmlFor="floating_standard"
            className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6  top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus: peer-focus:-translate-y-6"
          >
            Bottom Right
          </label>
        </div>
        <div className="relative z-0">
          <input
            onChange={bottomLeftText}
            type="text"
            id="floating_standard"
            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" "
          />
          <label
            htmlFor="floating_standard"
            className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6  top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus: peer-focus:-translate-y-6"
          >
            Bottom Left
          </label>
        </div>
      </div>
      {/*  */}
      {/* <div className="py-5 flex items-center justify-center w-full">
        <label className="flex flex-col items-center justify-center w-full border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-bray-300 dark:bg-gray-100  dark:hover:border-gray-500 ">
          <div className="flex flex-col items-center justify-center pt-3 pb-2">
            <svg
              className="w-6 h-6 mb-2 text-gray-500 dark:text-gray-400"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 20 16"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
              />
            </svg>
            <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
              <span className="font-semibold">Click to upload</span>
            </p>
          </div>
          <input
            onChange={handleUploadChange}
            id="dropzone-file"
            type="file"
            className="hidden"
          />
        </label>
      </div> */}
      {/*  */}
      <div className="py-5">
        <h2 className="text-lg  text-start font-semibold">Text Size</h2>
        <input
          onChange={textSize}
          id="default-range"
          type="range"
          min={15}
          max={30}
          className="w-full h-2 bg-gray-400 rounded-lg appearance-none cursor-pointer"
        />
      </div>
      {/*  */}
      <div className="flex py-5 gap-4">
        <span className="text-lg text-start font-semibold">Text Color</span>
        <button
          onClick={() => textColor("white")}
          className="border-2 border-gray-300 rounded-full w-6 h-6 focus:outline-none"
        ></button>
        <button
          onClick={() => textColor("gray")}
          className="border-2 border-gray-300 ml-1 bg-gray-700 rounded-full w-6 h-6 focus:outline-none"
        ></button>
        <button
          onClick={() => textColor("blue")}
          className="border-2 border-gray-300 ml-1 bg-indigo-500 rounded-full w-6 h-6 focus:outline-none"
        ></button>
        <button
          onClick={() => textColor("green")}
          className="border-2 border-gray-300 ml-1 bg-green-500 rounded-full w-6 h-6 focus:outline-none"
        ></button>
        <button
          onClick={() => textColor("yellow")}
          className="border-2 border-gray-300 ml-1 bg-yellow-500 rounded-full w-6 h-6 focus:outline-none"
        ></button>
      </div>
      <button
        onClick={saveDesign}
        className="px-[3rem] w-full lg:mt-[36px] mt-5 mb-auto hover:bg-[#2499eb] border-2 py-2 text-xl border-[#27a6ff] bg-[#27a6ff] inline-block rounded-md text-white "
      >
        Save Design
      </button>
    </div>
  );
};

export default Setting;
