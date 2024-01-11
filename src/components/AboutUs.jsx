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
      <div className='md:hidden'>
        <ContactHeading
          backgroundImage={backgroundimage1}
          heading="Crafting Legacy, Weaving Stories."
          description="The Aurum Memorabilia Journey. Join us in the pursuit of preserving and sharing the rich tapestry of sports and entertainment
          history through our meticulously curated collection of memorabilia."
        />
      </div>
      <div className='hidden md:block '>
        <ContactHeading  
          backgroundImage={backgroundimage1}
          heading="Crafting Legacy, Weaving Stories."
          description="The Aurum Memorabilia Journey. Join us in the pursuit of preserving and sharing the rich tapestry of sports and entertainment
          history through our meticulously curated collection of memorabilia."
        />
      </div>
      <AboutUsCollection />
      <GetInTouch />
      <Affiliates />
    </div>
  )
}
