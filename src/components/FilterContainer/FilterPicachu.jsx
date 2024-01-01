import React from 'react'
import filterpicachuimg from '../../assets/filterpicachu.svg'
import backgroundimage from '../../assets/filterpicachubg.svg';


export default function FilterPicachu() {
  return (
    <div>
      <div
      className='w-[292px] rounded-xl hidden lg:block '
      style={{
        backgroundImage: `url(${backgroundimage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        width: '100%',
      }}
    >
        <div className="px-[18px] mt-3.5 pt-4">

        <h1 className="text-white text-3xl font-semibold  uppercase leading-[38.40px]">Cominn soon</h1>
        <p className=" text-white text-[17px] font-normal  leading-snug">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
      </div>
      <div className="pt-1 flex flex-col items-center justify-center">
      <img src={filterpicachuimg} alt='' />
      </div>
      
    </div>
    </div>
  )
}
