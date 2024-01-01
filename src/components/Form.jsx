import React from 'react'
import LoginAndSign from './button/LoginAndSign'

export default function Form() {
    return (

        <div className="">
            <h1 className="text-white text-[35px] font-semibold uppercase leading-[44.80px]">Get In Touch</h1>
            <div className='md:w-[] xl:mt-4'>
                <p className="text-white pt-0.5 text-base font-normal leading-tight sm:leading-normal pb-4 ">Lorem ipsum dolor sit amet consectetur. Sem nunc varius id fringilla</p>
                <hr className='border-t-10 border-solid border-yellow-500 font-bold' />
            </div>
            <form action="submit" className="pt-[36px]">
                <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '20px' }}>
                    <label htmlFor="Ename" className="text-neutral-200 text-lg font-medium leading-[27px]" style={{ marginLeft: '5px' }}>Name</label>
                    <input
                        className="fname border-b-2 border-white p-2 mb-5 bg-transparent text-white outline-none"
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Enter Your Name"
                        required
                    />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '20px' }}>
                    <label htmlFor="Email" className="text-neutral-200 text-lg font-medium leading-[27px]" style={{ marginLeft: '5px' }}>Email</label>
                    <input
                        className="fname border-b-2 border-white p-2 mb-5 bg-transparent text-white outline-none"
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Enter Your Email Here"
                        required
                    />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '20px' }}>
                    <label htmlFor="Message" className="text-neutral-200 text-lg font-medium leading-[27px]" style={{ marginLeft: '5px' }}>Message</label>
                    <input
                        className="fname border-b-2 border-white p-2 mb-5 bg-transparent text-white outline-none"
                        type="text"
                        name="message"
                        id="message"
                        placeholder="Your Message"
                        required
                    />
                </div>
            </form>
            <LoginAndSign Text='Submit' />
        </div>

    )
}
