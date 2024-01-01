import React, { useState } from 'react';
import filterimg from '../../assets/filter.svg';
import arrow from '../../assets/arrowleft.svg';
import RangeFilter from '../filterrange/Range';
import LoginAndSign from '../button/LoginAndSign';

export default function Filter() {
  const [isHidden, setIsHidden] = useState(true);

  const toggleHidden = () => {
    setIsHidden(!isHidden);
  };

  return (
<div className={`bg-zinc-900 rounded-xl w-[292px] xl:w-[300px] 2xl:w-full text-white transition-all duration-500 ${isHidden ? 'h-16' : 'h-auto'}`}>
    {/* <div className="bg-zinc-900 rounded-xl w-[292px] xl:w-[300px] 2xl:w-full text-white"> */}
      <div className='flex justify-between px-5 py-2.5'>
        <div className='flex items-center justify-center gap-5'>
          <img src={filterimg} alt=""
           style={{
            width: '31px',
            height: '31px'
          }}
           />
          <div className="flex items-center">
            <h1 className="text-white text-center text-xl font-medium font-['Poppins'] leading-[23.04px]">Filter</h1>
          </div>
        </div>

        <div>
          <div
            onClick={toggleHidden}
            style={{
              width: '39px',
              height: '39px',
              borderRadius: '50%',
              overflow: 'hidden',
              backgroundColor: "#505050 ",
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
            }}
          >
            <img
              src={arrow}
              alt="Toggle"
              className="w-6 h-6 transform transition-transform"
              style={{ width: '40%', height: '40%', objectFit: 'cover', transform: isHidden ? 'rotate(-90deg)' : 'rotate(0deg)' }}
            />
          </div>
        </div>
      </div>

      <div className={`overflow-hidden ${isHidden ? 'h-0' : 'h-auto'}`}>
      {/* <div className={` ${isHidden ? 'hidden' : 'block'}`}> */}
        <div className="h-[10px] border-b border-b-neutral-700"></div>
        <div className='px-5 space-y-5 pt-5 items-center flex flex-col justify-center'>
          <RangeFilter title="Year" year1="2020" year2="2021" />
          <RangeFilter title="Price" year1="$500" year2="$1000" />
          <div className="pt-4 pb-10 w-full">
            <LoginAndSign Text="apply filter" />
          </div>
        </div>
      </div>
    </div>
  );
}
