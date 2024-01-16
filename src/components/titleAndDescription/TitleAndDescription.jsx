import React from "react";

function TitleAndDescription({ title, discription }) {
  return (
    <div className="py-[1rem] lg:pt-0 sm:mt-0 flex flex-col text-center">
      <h1 className="lg:text-[50px] text-[36px] font-semibold text-white capitalize">
        {title}
      </h1>
      {/* <p className="text-sm lg:text-lg text-center text-white lg:py-1 py-1 lg:px-[20%] flex justify-center items-center">
        {discription}
      </p> */}
    </div>
  );
}

export default TitleAndDescription;
