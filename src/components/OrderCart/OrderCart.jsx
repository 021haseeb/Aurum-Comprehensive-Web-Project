import React from 'react'
import orderImg from '../../assets/orderImg.png';
import { GrClose } from "react-icons/gr";

function OrderCart() {
  return (
    <div className="bg-[#282828] rounded-lg h-28 md:h-[144px]  flex justify-between my-5">
      <div className="flex h-full items-center px-1.5 md:px-5">

        <img src={orderImg} alt="" className="mr-1.5 md:mr-4 h-24 md:h-auto" />

        <div className="">
        
            <h1 className="text-white lg:text-xl font-bold line-clamp-2">Oswald the Lucky Rabbit Soccer Shirt</h1>
            
         
          <div className=" lg:text-right  2xl:mt-3">
            <h1 className="text-[#FFFFFF] text-[15px]  sm:text-xl">Price x Quantity</h1>
            <h1 className="text-[#FEBA12] lg:font-semibold lg:text-3xl">$.... <span className="text-[#8E8E8E] lg:font-semibold lg:text-lg">x 1</span></h1>
          </div>
        </div>
      </div>
      <GrClose className="text-[#ADADAD] flex w-5 h-5  justify-end m-3 cursor-pointer" />
    </div>
  )
}

export default OrderCart