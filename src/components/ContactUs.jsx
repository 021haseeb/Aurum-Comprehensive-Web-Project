/* eslint-disable no-unused-vars */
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
                heading="Connecting Passion to Service"
                description="Reach Out to Aurum Memorabilia for Inquiries, Assistance, and a Personalized Touch in Your
                Collecting Journey."
            />
      <ContactForm/>
      <GetInTouch />
      <Affiliates />
    </div>
  )
}
