import React, { useState } from 'react';

export default function STDBAbout({ title, subTitle, description, buttonText, buttonImage, buttonText1 }) {
  const [isHidden, setIsHidden] = useState(true);
  const halfLength = Math.ceil(description.length / 2);

  const toggleHidden = () => {
    setIsHidden(!isHidden);
  };

  return (
    <div>
      <div className="flex-col">
        <h1 className="text-yellow-500 text-[40px] font-bold uppercase leading-[51.20px]">{title}</h1>
        <h5 className="text-white text-[40px] font-semibold uppercase leading-[51.20px]">{subTitle}</h5>
        <p
          className={`text-white text-base font-normal leading-normal py-4 xl:w-[450px] ${
            isHidden ? 'opacity-80' : 'opacity-100'
          } transition-opacity duration-500`}
        >
          {/* {isHidden ? `${description.substring(0, halfLength)}...` : description} */}
          {description}
        </p>

        {/* <div className={`${isHidden ? 'hidden' : 'block'}`}> */}
          {/* <p className="text-white text-base font-normal leading-normal py-4 xl:w-[450px]">{description}</p> */}
        </div>
{/* 
        <div className="flex justify-between w-28 cursor-pointer" onClick={toggleHidden}>
          <button className="text-yellow-500 text-base font-bold leading-normal">
            {isHidden ? buttonText : buttonText1}
          </button>
          <img
            src={buttonImage}
            alt=""
            className={`ml-1 transition-transform transform ${isHidden ? 'rotate-0' : 'rotate-180'}`}
          />
        </div> */}

        {/* <div className="w-28">
          <hr className="h-1 border-none bg-yellow-500" />
        </div> */}
      </div>

  );
}
