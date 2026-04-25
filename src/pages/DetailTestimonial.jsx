/* eslint-disable no-unused-vars */
import React from 'react'
import bgBlog from '../assets/bgBlog.png';
import Dp2 from '../assets/Dp2.png';
import {
    FaLinkedin,
    FaFacebook,
    FaTwitter,
    FaInstagram
} from "react-icons/fa";
import ButtonShare from '../components/button/ButtonShare';
import GetInTouch from '../components/getInTouch/GetInTouch';
import Affiliates from '../components/affiliates/Affiliates';
import Star from '../components/star/Star';
import TextTyper from '../components/texttyper/TextTyper';



function DetailTestimonial() {
    const textToRender = 'Testimonial'
    return (
        <div>
            <div className="h-40 lg:h-[290px] 2xl:h-[425px] flex items-center justify-center"
                style={{
                    backgroundImage: `url(${bgBlog})`,
                    backgroundSize: 'cover', backgroundPosition: 'center'
                }}>
                <h1 className='text-3xl lg:text-[55px] font-semibold text-white capitalize lg:-mt-28 2xl:-mt-20 -mt-10'>
                    <TextTyper text={textToRender} interval={200} Markup={"code"}/>
                    </h1>
            </div>
            <div className="flex justify-center items-center z-10 -mt-[75px] lg:-mt-[9rem] 2xl:-mt-[10rem] ">
                <img src={Dp2} alt=''
                    className="rounded-full w-40 h-40 lg:w-auto lg:h-auto"
                />
            </div>
            <div className='flex-col flex justify-center items-center '>
                <h1 className="text-white text-2xl lg:text-[35px] font-semibold my-5 lg:my-10 ">Client Name</h1>
                <h1 className='text-[#757575] text-xs lg:text-base lg:w-[60%] text-center px-10'>
                    Lorem ipsum dolor sit amet consectetur.
                    Et dictum sed condimentum eget ut sapien ipsum in molestie. Venenatis elit sollicitudin mi non
                    sagittis ligula ipsum ullamcorper. Orci magna a luctus egestas vitae gravida elit. Ullamcorper
                    consequat suspendisse imperdiet malesuada pellentesque eleifend semper ullamcorper. In lacus rutrum quis
                    cras ullamcorper id eget.
                    Sagittis mi diam sit purus mauris quis fringilla gravida sit.
                </h1>
                <div className=" flex space-x-2  my-5 lg:my-10">
                <Star textcolor="text-yellow-500" />
                <Star textcolor="text-yellow-500" />
                <Star textcolor="text-yellow-500" />
                <Star textcolor="text-yellow-500" />
                <Star textcolor="text-white" />
              </div>
                <div className="flex justify-between lg:w-[20%]  gap-10  mb-5 lg:mb-10">
                    <a href="https://www.facebook.com/Aurummemorabilia" className="flex items-center" target="_blank" rel="noopener noreferrer">
                        <FaFacebook className="h-8 w-8 lg:h-10 lg:w-10 hover:text-[#FEBA00] hover:scale-110   text-[#545454]" />{" "}
                    </a>
                    <a href="https://www.instagram.com/aurum.memorabilia/?igshid=OGQ5ZDc2ODk2ZA%3D%3D" className="flex items-center" target="_blank" rel="noopener noreferrer">
                        <FaInstagram className="h-8 w-8 lg:h-10 lg:w-10  hover:text-[#FEBA00] hover:scale-110   text-[#545454]" />{" "}
                    </a>

                    <a href="https://twitter.com/Aurum_archives" className="flex items-center" target="_blank" rel="noopener noreferrer">
                        <FaTwitter className="h-8 w-8 lg:h-10 lg:w-10  hover:text-[#FEBA00] hover:scale-110   text-[#545454]" />{" "}
                    </a>

                    <a href="https://www.linkedin.com/company/aurum-memorabilia-w-l-l" className="flex items-center" target="_blank" rel="noopener noreferrer">
                        <FaLinkedin className="h-8 w-8 lg:h-10 lg:w-10 hover:text-[#FEBA00] hover:scale-110  text-[#545454]" />{" "}
                    </a>
                </div>
                <ButtonShare btnLabel="Share this review" textColor='#FEBA00' arrowColor="#FEBA00" boderColor='#FEBA00' />
            </div>
            <GetInTouch />
            <Affiliates />
        </div>
    )
}

export default DetailTestimonial