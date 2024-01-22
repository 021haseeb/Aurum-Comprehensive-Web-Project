import React from 'react'
import orderImg from '../../assets/orderImg.png';
import { GrClose } from "react-icons/gr";

function OrderCart({ data , removeItem}) {
  return (
    <div className="bg-[#282828] rounded-lg h-28 md:h-[144px]  flex justify-between my-5">
      <div className="flex h-full items-center px-1.5 md:pl-5">
        <img src={data?.imageURL} alt="" className="mr-1.5 md:mr-4 h-24  md:w-[8rem] md:h-[7rem] rounded-lg" />
        <div className='2xl:w-[30rem] border border-red-500'>
        <div className=" w-full">
          <h1 className="text-white text-sm md:text-sm lg:text-lg lg:font-medium line-clamp-2 capitalize lg:mb-1">{data?.heading}</h1>
        </div>
          <div className="text-right lg:text-right md:text-left ">
            <h1 className="text-[#FFFFFF] md:text-sm text-sm pt-1 border-[#404040] border-t ">Price x Quantity</h1>
            <h1 className="text-[#FEBA12] lg:font-semibold mt-1 lg:text-2xl text-lg ">{data?.price} <span className="text-[#8E8E8E] lg:font-semibold text-sm lg:text-base">x 1</span></h1>
          </div>
          </div>
      </div>
      <GrClose className="text-[#ADADAD] flex md:w-5 md:h-5 w-4 h-4 justify-end m-2  md:m-3  cursor-pointer" onClick={()=>removeItem(data._id)} />
    </div>
  )
}

export default OrderCart