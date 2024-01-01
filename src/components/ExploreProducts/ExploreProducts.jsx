import React from 'react';
import backgroundimage from '../../assets/Rectangle42200.svg';
import image1 from '../../assets/grouppics.png';
import Button from '../button/button';

export default function ExploreProducts() {
  return (
    <>
      <div className='bg-cover md:flex md:flex-row-reverse lg:px-6 h-[709px] bg-center bg-no-repeat xl:h-[585px] lg:gap-x-6 2xl:my-28 lg:my-28 lg:h-[470px] md:h-[370px] 2xl:h-[46rem] w-full' style={{ backgroundImage: `url(${backgroundimage})` }}>
        <div className='text-center pt-28 md:pt-0 md:w-1/2 md:text-start md:flex md:justify-center md:items-center xl:pl-7 '>
          {/* <div className='flex-col justify-center'> */}
          <div className="lg:mx-6 md:mx-3.5 md:mt-2">
          <h1 className="text-white  text-4xl md:text-3xl lg:text-5xl xl:text-[65px] font-bold uppercase md:leading-[41.92px] leading-4">Now Visit</h1>
          <h1 className="text-white text-3xl md:text-2xl  xl:text-5xl  font-bold uppercase leading-[51.20px] inline-block border-b-2 border-black">Our Store</h1>
          <p className="text-white mx-4 md:mx-0 lg:text-xl md:text-lg lg:font-normal md:font-light leading-tight md:leading-relaxed lg:mt-[14px] mt-4 whitespace-normal">
            Lorem ipsum dolor sit amet consectetur. Sem nunc varius id fringilla
          </p>
          <div className="flex justify-center md:justify-start items-center mt-6 md:mt-1">
            <Button
              btnLabel="More Products"
              bgColor="black"
              arrowColor="white"
              textColor="white" 
              pageLink="/Trade"
              />
          </div>
          </div>
        </div>
        <div className='lg:w-[58%] md:w-[70%] flex justify-center items-center mt-14 md:mt-0'>
          <img src={image1} alt="product" className='2xl:h-[45rem] lg:h-[33rem] md:h-[337px]' />
        </div>
      </div>
    </>
  )
}
