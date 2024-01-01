import React from 'react'
import TitleAndDescription from '../titleAndDescription/TitleAndDescription'
import Bahrain from '../../assets/Bahrain.svg'
import RFC from '../../assets/RFC.svg'
import Brinks from '../../assets/Brinks.svg'

const LOGOS = [
  <img src={Bahrain} alt=""/>,
  <img src={RFC} alt=""/>,
  <img src={Brinks} alt=""/>,
];

function Affiliates() {
  return (
    <div className='bg-[#161515] lg:pt-5 pt-32 sm:mt-0 '>
      <div className='pt-10 lg:pt-0'>
      <TitleAndDescription
        title={"Our Affiliates"}
        discription={"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dictum aliquet accumsan porta lectus ridiculus in mattis."}
      />
      </div>
      <div className="relative m-auto  overflow-hidden">
        <div className='py-7 justify-end items-center px-[10%] animate-infinite-slider  flex '>
          {LOGOS.map((logo, index) => (
            <div className="w-[33.3%] mx-auto" key={index}>
              {logo}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Affiliates


