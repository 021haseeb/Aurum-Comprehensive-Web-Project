import React from 'react'
// import FLogo from '../../../../assets/FLogo.png'
import { FaInstagram } from "react-icons/fa";
import {
    FaLinkedin,
    FaFacebook,
    FaTiktok,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
// import ReferralClipboard from './ReferralClipboard';

function ReferalInvite({ inviteModal }) {
    // const [modalA, setAModal] = useState(false);

    return (
        <div >
            <div className="flex justify-end  gap-5 pt-5">
                <a href="https://www.facebook.com" className="flex items-center" target="_blank" rel="noreferrer">
                    <FaFacebook className="h-6 w-6 lg:h-8 lg:w-8 mr-5 text-[#FEBA00]" />
                </a>
                <a href="https://twitter.com" className="flex items-center" target="_blank" rel="noreferrer">
                    <FaXTwitter className="h-6 w-6 lg:h-8 lg:w-8  mr-5  text-[#FEBA00]" />{" "}
                </a>
                <a href="https://www.instagram.com" className="flex items-center" target="_blank" rel="noreferrer">
                    <FaInstagram className="h-6 w-6 lg:h-8 lg:w-8  mr-5  text-[#FEBA00]" />{" "}
                </a>
                <a href="https://www.tiktok.com" className="flex items-center" target="_blank" rel="noreferrer">
                    <FaTiktok className="h-6 w-6 lg:h-8 lg:w-8  mr-5  text-[#FEBA00]" />{" "}
                </a>
                <a href="https://www.linkedin.com" className="flex items-center" target="_blank" rel="noreferrer">
                    <FaLinkedin className="h-6 w-6 lg:h-8 lg:w-8  text-[#FEBA00]" />{" "}
                </a>

            </div>

        </div>
    )
}

export default ReferalInvite