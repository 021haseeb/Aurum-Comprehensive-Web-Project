import React from 'react';
import backgroundimage from '../../assets/bannerbg.png';
import containerimg from '../../assets/bannercontainerimg.png'

export default function BannerContainer() {
  return (
    <div className="w-full overflow-hidden mr-7 hidden lg:block">
      <div
        className="flex rounded-[10px] lg:h-[265px] xl:h-[295px] 2xl:h-[328px] w-full"
        style={{
          backgroundImage: `url(${backgroundimage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="w-1/2 flex justify-center items-center">
        <div>
          <h1 className="text-white text-[40px] xl:text-[64px] font-bold uppercase leading-normal  xl:leading-[81.92px]">now visit</h1>
          <p className="text-white text-3xl xl:text-5xl font-bold uppercase leading-normal xl:leading-[76.80px]">our store</p>
        </div>
        </div>
        <div className=" lg:mt-14 xl:mt-8">
            <img src={containerimg} alt="" srcset="" />
        </div>
      </div>
    </div>
  );
}
