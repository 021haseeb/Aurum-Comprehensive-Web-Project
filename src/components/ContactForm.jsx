/* eslint-disable no-unused-vars */
import React from 'react'
import Map from './Map'
import FormBg from '../assets/FormBg.svg';
import AurmContactForm from './AurmContactForm';


export default function ContactForm() {

    return (
        <>
            <div className='pt-9  lg:pt-14 xl:pt-16 mx-[29px] md:mx-[35px] md:flex lg:mx-[50px] xl:mx-[65px]  mb-20'>
                {/* Form Section */}
                <div className='md:hidden'>
                    <AurmContactForm />
                </div>
                <div className='hidden md:block lg:h-[590px] xl:h-[720px] xl:pt-16 xl:px-14 lg:pt-9 md:h-[566px] 
                md:px-8 bg-cover bg-center bg-no-repeat md:w-1/2 md:pt-[25px]'
                    style={{
                        backgroundImage: `url(${FormBg})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat'
                    }}>
                    <AurmContactForm />
                </div>

                <div className="md:w-1/2 md:pl-10 lg:pl-12 xl:px-14">
                    <Map />
                </div>
            </div>
        </>
    )
}
