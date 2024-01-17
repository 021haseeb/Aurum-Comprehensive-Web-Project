import React from 'react'

function DDT({total}) {
  return (
    <div className="  space-y-4">
    <div className='flex w-full justify-between items-center text-white'>
      <p className=" text-start text-lg">Delivery</p>
      <div className="flex gap-0.5 justify-center">
      <p className="text-start text-xl font-semibold">20% </p>
      <span className="text-lg font-normal">Express</span>
      </div>
    </div>
    <div className='flex w-full justify-between items-center text-white'>
      <p className=" text-start text-lg ">Discount</p>
      <div className="flex gap-0.5 justify-center">
      <p className="text-start text-xl font-semibold">10% </p>
      {/* <span className="text-lg font-normal">Express</span> */}
      </div>
    </div>
    <div className='flex w-full justify-between items-center text-white'>
      <p className=" text-start text-lg ">Total</p>
      <div className="flex gap-0.5 justify-center">
      <p className="text-start text-4xl font-bold text-[#FEBA12]">${total}</p>
      {/* <span className="text-lg font-normal">Express</span> */}
      </div>
    </div>
    {/* <div className='flex text-white gap-40'>
      <p className=" text-start text-xl w-[26%]">Discount</p>
      <p className="text-start text-xl font-semibold">10%</p>
    </div> */}
    {/* <div className='flex text-white gap-40'>
      <p className=" text-start text-xl">Total</p>
      <p className="text-start text-4xl font-bold text-[#FEBA12]">$410.00</p>
    </div> */}
  </div>
  )
}

export default DDT