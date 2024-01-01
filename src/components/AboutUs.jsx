import React from 'react'
import ContactHeading from './ContactHeading'
import backgroundimage from '../assets/bgcontact.png';
import backgroundimage1 from '../assets/bgaboout.png';
import AboutUsCollection from './aboutusCollection/AboutUsCollection';
import GetInTouch from './getInTouch/GetInTouch';
import Affiliates from './affiliates/Affiliates';


export default function AboutUs() {
  return (
    <div>
      
      <div className=' border border-red-500'>
        <ContactHeading
          backgroundImage={backgroundimage1}
          heading="About US"
          description="Welcome to Aurum Memorabilia, where cherished history finds its home. We are a passionate team of collectors and enthusiasts dedicated to curating an extraordinary collection of authentic memorabilia."
        />
      </div>
      <AboutUsCollection />
      <GetInTouch />
      <Affiliates />
    </div>
  )
}
