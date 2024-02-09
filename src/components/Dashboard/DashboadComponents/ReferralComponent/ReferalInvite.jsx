import React, { useState } from 'react'
import FLogo from '../../../../assets/FLogo.png'
import { FaInstagram } from "react-icons/fa";
import {
    FaLinkedin,
    FaFacebook,
    FaTiktok,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import ReferralClipboard from '../../ReferralComponent/ReferralClipboard';





function ReferalInvite() {
    const [modalA, setAModal] = useState(true);

    return (
        <div>

            <button className="btn lg:text-md  text-yellow-500 capitalize" onClick={() => setAModal(true)}> View Top Referrers</button>
            <dialog id="my_modal_3" className={`rounded-lg modal inset-0 z-10 flex 
                    flex-col items-center justify-center  
                    shadow-lg  transform transition-all bg-[#272727] 
                    sm:justify-start ${modalA ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 sm:translate-y-0'} 
                    transition-all duration-300 top-[15%] left-[35%]`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-headline">
                <div className="w-full  transition-all transform sm:max-w-2xl">
                    <div className="modal-box rounded-md flex flex-col justify-center items-center">
                        <form method="dialog">
                            <button className="bg-[#444444] p-1 w-8 font-bold rounded-full absolute right-4 top-4" onClick={() => setAModal(false)}>✕</button>
                        </form>
                        <div className={`lg:w-[35rem] lg:h-[17rem] hidden lg:flex justify-center items-center`}>

                            <div className='flex-col flex justify-between gap-10 items-center my-10 '>
                                <img src={FLogo} alt="" className='w-[30%] mb-20' />
                                <ReferralClipboard text={`https://aurummt.com/Register/${JSON.parse(localStorage.getItem('user'))?.referralCode} `} />
                                <ReferralClipboard text={`https://aurummt.com/Register/${JSON.parse(localStorage.getItem('user'))?.referralCode} `} />
                                <div className="flex justify-center lg:justify-start gap-7 pt-2">
                                    <a href="https://www.facebook.com/Aurummemorabilia" className="flex items-center" target="_blank" rel="noreferrer">
                                        <FaFacebook className="h-6 w-6 lg:h-8 lg:w-8 mr-5 text-[#FEBA00]" />
                                    </a>
                                    <a href="https://twitter.com/Aurum_archives" className="flex items-center" target="_blank" rel="noreferrer">
                                        <FaXTwitter className="h-6 w-6 lg:h-8 lg:w-8  mr-5  text-[#FEBA00]" />{" "}
                                    </a>
                                    <a href="https://www.instagram.com/aurum.memorabilia/?igshid=OGQ5ZDc2ODk2ZA%3D%3D" className="flex items-center" target="_blank" rel="noreferrer">
                                        <FaInstagram className="h-6 w-6 lg:h-8 lg:w-8  mr-5  text-[#FEBA00]" />{" "}
                                    </a>
                                    <a href="https://www.tiktok.com/@aurum.memorabilia?_t=8igyLeb1p2t&_r=1" className="flex items-center" target="_blank" rel="noreferrer">
                                        <FaTiktok className="h-6 w-6 lg:h-8 lg:w-8  mr-5  text-[#FEBA00]" />{" "}
                                    </a>
                                    <a href="https://www.linkedin.com/company/aurum-memorabilia-w-l-l/" className="flex items-center" target="_blank" rel="noreferrer">
                                        <FaLinkedin className="h-6 w-6 lg:h-8 lg:w-8  mr-5 text-[#FEBA00]" />{" "}
                                    </a>
                                </div>
                            </div>



                        </div>

                    </div>
                </div>
            </dialog>
        </div>
    )
}

export default ReferalInvite