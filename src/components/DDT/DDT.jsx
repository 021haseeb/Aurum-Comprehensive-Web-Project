import React from 'react'

function DDT() {
  return (
    <div className="space-y-4">
    <div className='flex w-full text-white gap-40'>
      <p className=" text-start text-lg w-[26%]">Delivery</p>
      <p className="text-start text-xl font-semibold">20% <span className="text-lg font-normal">Express</span></p>
    </div>
    <div className='flex text-white gap-40'>
      <p className=" text-start text-xl w-[26%]">Discount</p>
      <p className="text-start text-xl font-semibold">10%</p>
    </div>
    <div className='flex text-white gap-40'>
      <p className=" text-start text-xl w-[26%]">Total</p>
      <p className="text-start text-4xl font-bold text-[#FEBA12]">$410.00</p>
    </div>
  </div>
  )
}

export default DDT