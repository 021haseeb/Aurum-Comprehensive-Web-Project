import React from 'react'
import orderImg from '../../assets/orderImg.png';
import { GrClose } from "react-icons/gr";

function OrderCart() {
  return (
    <div className="bg-[#282828] rounded-lg h-[144px] flex justify-between my-5">
    <div className="flex h-full items-center  px-5">
      <img src={orderImg} alt="" className="mr-4" />
      <div className=''>
        <h1 className="text-white text-xl font-bold line-clamp-2">Oswald the Lucky Rabbit Soccer Shirt</h1>
        <div className=" text-right  2xl:mt-3">
          <h1 className="text-[#FFFFFF] text-xl">Price x Quantity</h1>
          <h1 className="text-[#FEBA12] font-semibold text-3xl">$.... <span className="text-[#8E8E8E] font-semibold text-lg">x 1</span></h1>
        </div>
      </div>
    </div>
    <GrClose className="text-[#ADADAD] w-5 h-5 flex justify-end lg:m-3 cursor-pointer" />
  </div>
  )
}

export default OrderCart