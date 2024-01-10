import React from 'react';

const RangeFilter = ({ title }) => {
  return (
    <div className="2xl:items-center 2xl:flex-col 2xl:justify-center" >
      <h1 className="text-white text-lg leading-[20px] pb-[7px] ">{title}</h1>
      <div className="flex items-center  gap-3 2xl:gap-5">
        <input
          type="number"
          className=" text-center outline-none text-base  w-20 2xl:w-24 border-[#FEBA12]  py-[5px] bg-transparent rounded-[10px] mx-auto"
          // value={}
          min="0"
          placeholder='Min'

        />

        <div className="h-[2px] w-16 bg-[#FEBA12] "></div>
        <input
          type="number"
          className=" text-center outline-none text-base w-20 2xl:w-24 border-[#FEBA12]  py-[5px] bg-transparent rounded-[10px] mx-auto"
          // value=""
          min="0"
          placeholder='Max'

        />
      </div>
      <p className='text-[#FEBA12] text-sm underline cursor-pointer tracking-wide pt-4'>Apply Filter</p>
    </div>
  );
};

export default RangeFilter;
