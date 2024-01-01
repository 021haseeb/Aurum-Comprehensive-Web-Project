import React from "react";

const Display = ({ display, textFormat }) => {
  console.log(display.textColor);
  return (
    <div className="card card-content ">
      <div className="relative text-center">
        <img
          className="img-responsive w-[90%]"
          src={`https://res.cloudinary.com/dkkgmzpqd/image/upload/v1545217305/T-shirt%20Images/${display.tshirtColor}`}
          alt="tShirt"
        />
      </div>

      <div className="absolute text-center top-[15%] 2xl:h-[30rem] 2xl:w-[23rem] 2xl:top-[19rem] 2xl:left-[24.5rem] lg:h-[24rem] lg:w-[20rem] lg:top-[18rem] lg:left-[12.6rem] md:h-[20rem] md:w-[16rem] md:top-[16rem] md:left-[8rem] sm:h-[16rem] sm:w-[14rem] sm:top-[14rem] sm:left-[6rem] border border-slate-100/10">
        {/* top right */}
        <div className="flex justify-between text-center gap-2 top-0">
          <div className="flex-wrap relative text-white transform capitalize font-semibold text-xl  w-auto text-start">
            <p style={{ fontSize: textFormat, color: display.textColor }}>
              {display.topRightText}
            </p>
          </div>
          {/* top Left */}
          <div className="relative text-white transform capitalize font-semibold text-xl  w-auto text-end">
            <p style={{ fontSize: textFormat, color: display.textColor }}>
              {display.topLeftText}
            </p>
          </div>
        </div>
        {/* Center */}
        <div className="relative text-white h-[17rem] flex justify-center items-center transform capitalize font-semibold text-4xl  w-auto">
          <p style={{ color: display.textColor }}>{display.centerText}</p>
        </div>
        {/* Bottom Right */}
        <div className="absolute flex justify-between text-center gap-2 bottom-0">
          <div className="text-white transform capitalize font-semibold text-xl  w-auto text-start">
            <p style={{ fontSize: textFormat, color: display.textColor }}>
              {display.bottomRightText}
            </p>
          </div>

          {/* Bottom Left */}
          <div className="ml-10 text-white transform capitalize bg-red font-semibold size text-xl w-auto text-end">
            <p style={{ fontSize: textFormat, color: display.textColor }}>
              {display.bottomLeftText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Display;
