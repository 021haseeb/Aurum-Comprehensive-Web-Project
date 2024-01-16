/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/anchor-has-content */
import React from "react";
import FLogo from "../../assets/FLogo.png";
import { TbPhoneCall } from "react-icons/tb";
import { HiOutlineMailOpen } from "react-icons/hi";
import { GrLocationPin } from "react-icons/gr";
import { FaInstagram } from "react-icons/fa";
import {
  FaLinkedin,
  FaFacebook,
  FaTwitter,
  FaTiktok,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import FooterLinks from "../FooterLinks/FooterLinks";
import DLA from "../DLA";

function Footer() {
  return (
    <div>
      <footer className="py-3 2xl:py-[3rem] lg:py-10 px-[1rem] 2xl:px-[8rem] lg:px-[4.5rem] ">
        <div className="my-8  flex flex-col lg:flex-row text-center lg:text-start  2xl:gap-[4rem] lg:gap-[1rem] ">
          <div className="lg:w-[23%] w-full text-sm pb-5 lg:pb-0 ">
            <div className="flex sm:flex-none items-center justify-center lg:justify-start">
              <Link to="/">
                <img src={FLogo} alt="Logo" className="h-[160px] lg:h-[210px]" />
              </Link>
            </div>
            {/* <p className="text-white text-lg pt-2">
              Aurum Memorabilia stands as a testament to the enduring power of the past, inspiring wonder and admiration in the
              hearts of all who venture into the captivating world of history's timeless treasures.
            </p> */}
            {/* <div className="flex justify-center lg:justify-start pt-14">
              <a href="https://www.facebook.com/Aurummemorabilia" className="flex items-center" target="_blank">
                <FaFacebook className="h-6 w-6 lg:h-8 lg:w-8 mr-5 text-[#FEBA00]" />
              </a>
              <a href="https://twitter.com/Aurum_archives" className="flex items-center" target="_blank">
                <FaTwitter className="h-6 w-6 lg:h-8 lg:w-8  mr-5  text-[#FEBA00]" />{" "}
              </a>
              <a href="https://www.instagram.com/aurum.memorabilia/?igshid=OGQ5ZDc2ODk2ZA%3D%3D" className="flex items-center" target="_blank">
                <FaInstagram className="h-6 w-6 lg:h-8 lg:w-8  mr-5  text-[#FEBA00]" />{" "}
              </a>
              <a href="https://www.tiktok.com/@aurum.memorabilia?_t=8igyLeb1p2t&_r=1" className="flex items-center" target="_blank">
                <FaTiktok className="h-6 w-6 lg:h-8 lg:w-8  mr-5  text-[#FEBA00]" />{" "}
              </a>
              <a href="https://www.linkedin.com/company/aurum-memorabilia-w-l-l/" className="flex items-center" target="_blank">
                <FaLinkedin className="h-6 w-6 lg:h-8 lg:w-8  mr-5 text-[#FEBA00]" />{" "}
              </a>
            </div> */}
          </div>
          <div className="lg:w-[15%] w-full text-sm pb-5 lg:pb-0 flex-col justify-start items-center  ">
            <p className="font-bold transform uppercase text-xl text-white pb-3">Company</p>
            <nav className="flex flex-col items-center lg:items-baseline justify-center lg:justify-normal">
              <FooterLinks title='Our Essence' linkpage="/AboutUs" />
              {/* <FooterLinks title='Why Us' linkpage="/DetailTestimonial" /> */}
              <FooterLinks title='Reach Us' linkpage="/ContactUs" />
              <FooterLinks title='Verification' linkpage="/Verification" />
              <FooterLinks title='Media Kit' linkpage="/#" />
            </nav>
          </div>
          <div className="lg:w-[15%] w-full text-sm pb-5 lg:pb-0 flex-col justify-start items-center ">
            <p className="font-bold transform uppercase text-xl text-white pb-3">Help</p>
            <nav className="flex flex-col items-center lg:items-baseline justify-center lg:justify-normal">
              <FooterLinks title='Our Values' />
              <FooterLinks title='Grading Terms' />
              <FooterLinks title='Terms & Condition' linkpage="/TermAndCondition"  />
              <FooterLinks title='Privacy Policy' />
            </nav>
          </div>
          <div className="lg:w-[23%] w-full text-sm pb-5 flex-col justify-center  lg:justify-start items-center ">
            <p className="font-bold transform uppercase text-xl text-white pb-4">Recent Posts</p>
            <nav className="flex flex-col justify-center items-center lg:items-start">
              <DLA date='Dec. 12,2023' text='Jewellery Arabia' admin='Admin' />
              <DLA date='Dec. 12,2023' text='Jewellery Arabia' admin='Admin' />
            </nav>
          </div>

          <div className="lg:w-[24%] w-full text-sm flex flex-col items-center lg:items-baseline justify-start lg:justify-normal lg:flex ">
            <p className="font-bold transform uppercase text-lg text-white pb-3">Have a Questions?</p>
            <span className="flex items-center ">
              <GrLocationPin className="h-6 w-6 mr-2 text-[#FEBA00] flex-shrink-0" />
              <a className="py-2 text-white" href="">
                Bahrain Office 5th Floor, East Tower Bahrain Financial Harbour
              </a>
            </span>
            <span className="flex items-center">
              <TbPhoneCall className="h-6 w-6 mr-2 text-[#FEBA00]" />{" "}
              <a
                className="py-2 text-white"
                href="tel:+9733883813"
              >
                (+973) 38838136
              </a>
            </span>

            <span className="flex items-center">
              <HiOutlineMailOpen className="h-6 w-6 mr-2 text-[#FEBA00]" />{" "}
              <a
                className="py-2 text-white"
                href="mailto:sales@rushordertees.com"
              >
                info@aurummemorabilia.com
              </a>
            </span>
            <div className="flex justify-center lg:justify-start pt-3">
              <a href="https://www.facebook.com/Aurummemorabilia" className="flex items-center" target="_blank">
                <FaFacebook className="h-6 w-6 lg:h-8 lg:w-8 mr-5 text-[#FEBA00]" />
              </a>
              <a href="https://twitter.com/Aurum_archives" className="flex items-center" target="_blank">
                <FaTwitter className="h-6 w-6 lg:h-8 lg:w-8  mr-5  text-[#FEBA00]" />{" "}
              </a>
              <a href="https://www.instagram.com/aurum.memorabilia/?igshid=OGQ5ZDc2ODk2ZA%3D%3D" className="flex items-center" target="_blank">
                <FaInstagram className="h-6 w-6 lg:h-8 lg:w-8  mr-5  text-[#FEBA00]" />{" "}
              </a>
              <a href="https://www.tiktok.com/@aurum.memorabilia?_t=8igyLeb1p2t&_r=1" className="flex items-center" target="_blank">
                <FaTiktok className="h-6 w-6 lg:h-8 lg:w-8  mr-5  text-[#FEBA00]" />{" "}
              </a>
              <a href="https://www.linkedin.com/company/aurum-memorabilia-w-l-l/" className="flex items-center" target="_blank">
                <FaLinkedin className="h-6 w-6 lg:h-8 lg:w-8  mr-5 text-[#FEBA00]" />{" "}
              </a>
            </div>
          </div>
        </div>
      </footer>
      <div className="h-[64px] w-full bg-black flex justify-center items-center">
        <p className="text-white text-sm">
          © Copyright 2023 AURUM <span className="">All rights Reserved.</span>
        </p>
      </div>
    </div>
  );
}

export default Footer;
