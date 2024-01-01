import React from 'react';

const RangeFilter = ({ title, year1, year2 }) => {
  return (
    <div className="2xl:items-center 2xl:flex-col 2xl:justify-center" >
      <h1 className="text-white text-lg 2xl:text-2xl font-medium leading-[23.04px] pb-[7px] px-1">{title}</h1>
      <div className="flex items-center  gap-3 2xl:gap-5">
      <input
  type="text"
  className="border text-center outline-none text-lg 2xl:text-xl w-20 2xl:w-24 border-yellow-500 py-[6.5px] bg-zinc-900 rounded-[10px] mx-auto"
  value={year1}
  readOnly
/>

        <div className="h-[2px] w-16 bg-yellow-400"></div>
        <input
  type="text"
  className="border text-center outline-none text-lg 2xl:text-xl w-20 2xl:w-24 border-yellow-500 py-[6.5px] bg-zinc-900 rounded-[10px] mx-auto"
  value={year2}
  readOnly
/>

      </div>
    </div>
  );
};

export default RangeFilter;
