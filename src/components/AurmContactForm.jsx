/* eslint-disable no-unused-vars */
import React, { useState, useRef } from 'react'
import  LoginAndSign  from './button/LoginAndSign'
import emailjs from '@emailjs/browser';
import { YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, YOUR_PUBLIC_KEY } from '../appConsts'
import { toast } from 'react-toastify';

export default function AurmContactForm() {
    const form = useRef();


    const [details, setDetails] = useState({
        name: "", email: "", message: ""
    })

    const handleSubmit = (e) => {
        e.preventDefault();
        emailjs.send(YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, details, YOUR_PUBLIC_KEY)
            .then((result) => {
                toast.success("Your Message Sent Successfully!");
                setDetails({ name: "", email: "", message: "" })
                // console.log(result.text);
            }, (error) => {
                // console.log(error.text);
                toast.error(error.text);
            });

    }
    const onChange = (e) => {

        setDetails((prevState) => ({
            ...prevState,
            [e.target.name]: e.target.value,
        }));
    };
    return (

        <div className="">
            <h1 className="text-white text-[35px] font-semibold uppercase leading-[44.80px]">Get In Touch</h1>
            <div className='md:w-[] xl:mt-4'>
                {/* <p className="text-white pt-0.5 text-base font-normal leading-tight sm:leading-normal pb-4 ">Lorem ipsum dolor sit amet consectetur. Sem nunc varius id fringilla</p> */}
                <hr className='border-t-10 border-solid border-yellow-500 font-bold' />
            </div>
            <form ref={form} onSubmit={handleSubmit} className="pt-[36px]">
                <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '20px' }}>
                    <label htmlFor="Ename" className="text-neutral-200 text-sm font-medium leading-[27px]" style={{ marginLeft: '5px' }}>Name</label>
                    <input
                        className="fname p-2 mb-5 bg-transparent text-white outline-none"
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Enter Your Name"
                        required
                        onChange={onChange}
                    />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '20px' }}>
                    <label htmlFor="Email" className="text-neutral-200 text-sm font-medium leading-[27px]" style={{ marginLeft: '5px' }}>Email</label>
                    <input
                        className="fname  p-2 mb-5 bg-transparent text-white outline-none"
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Enter Your Email Here"
                        required
                        onChange={onChange}
                    />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '20px' }}>
                    <label htmlFor="Message" className="text-neutral-200 text-sm font-medium leading-[27px]" style={{ marginLeft: '5px' }}>Message</label>
                    <input
                        className="fname  p-2 mb-5 bg-transparent text-white outline-none"
                        type="text"
                        name="message"
                        id="message"
                        placeholder="Your Message"
                        required
                        onChange={onChange}
                    />
                </div>
                <LoginAndSign Text='Submit' />
            </form>

        </div>

    )
}
