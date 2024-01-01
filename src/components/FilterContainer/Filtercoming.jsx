import React from 'react';
import backgroundimage from '../../assets/filtercomingup.svg';
import kobeimg from '../../assets/kobe.png';

export default function Filtercoming() {
  return (
    <div
      className='lg:w-[292px] w-[310px] 2xl:w-full  rounded-xl '
      style={{
        backgroundImage: `url(${backgroundimage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        // width: '100%',
      }}
    >
      <div className="pt-3 flex flex-col items-center justify-center">
      <img src={kobeimg} alt='' />
      </div>
      <div className="px-[18px] mt-3.5 pb-8 text-center lg:text-start">
        <h1 className="text-white text-3xl font-semibold  uppercase leading-[38.40px]">Cominn soon</h1>
        <p className=" text-white text-[17px] font-normal  leading-snug">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      </div>
    </div>
  );
}
