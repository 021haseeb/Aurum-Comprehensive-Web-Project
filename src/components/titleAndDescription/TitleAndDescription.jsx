import React from "react";

function TitleAndDescription({ title, discription }) {
  return (
    <div className="pt-[2rem] mt-6 sm:mt-0 flex flex-col text-center">
      <h1 className="2xl:text-[55px] lg:text-[55px] text-[40px] font-bold pb-2 text-white ">
        {title}
      </h1>
      <p className="text-sm lg:text-lg 2xl:mb-10 lg:mb-8 text-center text-white lg:py-5 py-3 lg:px-[20%] flex justify-center items-center">
        {discription}
      </p>
    </div>
  );
}

export default TitleAndDescription;
