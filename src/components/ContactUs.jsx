import React from 'react'
import ContactHeading from './ContactHeading'
import ContactForm from './ContactForm'
import backgroundimage from '../assets/bgcontact.png';

import Affiliates from './affiliates/Affiliates'
import GetInTouch from './getInTouch/GetInTouch';



export default function ContactUs() {
  return (
    <div className=''>
      <ContactHeading
                backgroundImage={backgroundimage}
                heading="Contact US"
                description="Welcome to Aurum Memorabilia, where cherished history finds its home. We are a passionate team of collectors and enthusiasts dedicated to curating an extraordinary collection of authentic memorabilia."
            />
      <ContactForm/>
      <GetInTouch />
      <Affiliates />
    </div>
  )
}
