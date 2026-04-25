/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import bg_verification from '../assets/bg_verification.png';
import GetInTouch from '../components/getInTouch/GetInTouch';
import Affiliates from '../components/affiliates/Affiliates';
// import TextTyper from '../components/texttyper/TextTyper';
import Table from '../components/Table/Table';

import axios from "axios";
import { HOST } from "../appConsts";
import { toast } from 'react-toastify';


export default function Verification() {

const [verificationId,setVerificationId]=useState("")
const [verificationDetails,setVerificationDetails]=useState({})
const   handleSubmit= async(e)=>{
    e.preventDefault();
   if(verificationId){
    const response = await axios.get(HOST + `/productVerification/getVerifiedProductById?certificateID=${verificationId}`);
    setVerificationDetails(response.data)
    console.log(response)
   }else{
    toast.error(" Certificate ID should not be null")
   }
}

    // const textToRender = 'Verification'
    return (
        <div>
            <div className="h-[160px] lg:h-[342px] 2xl:h-[420px] flex items-center justify-center"
                style={{
                    backgroundImage: `url(${bg_verification})`,
                    backgroundSize: 'cover', backgroundPosition: 'center'
                }}>
                <h1 data-aos="fade-up" className='text-white text-[40px] lg:text-[55px] font-semibold leading-[70.40px]'>
                    {/* <TextTyper text={textToRender} interval={200} Markup={"code"} /> */}
                    Verification
                </h1>
            </div>
            <div className="flex flex-col items-center justify-center lg:mt-[88px] mx-5 lg:mx-[69px]">
                <div className='my-6 lg:my-[45px]'>
                    <span className="text-white text-[25px] lg:text-[40px] font-semibold leading-[51.20px]">Please Enter your </span>
                    <span className="text-yellow-400 text-[25px] lg:text-[40px] font-semibold leading-[51.20px]">Certificate ID</span>
                </div>
                <div className="w-[300px] lg:w-[694px]">
                    <form className="items-start">
                        <div className="relative mb-5 flex items-center w-full ">
                            <input
                                type="text"
                                id="Verificationid"
                                className="shadow-lg bg-[#2A2A2A] text-white text-md lg:text-lg font-medium rounded-full w-full p-3.5 "
                                placeholder="Certificate ID"
                                required
                                name='verificationId'
                                onChange={(e)=>setVerificationId(e.target.value)}
                            />
                            <button
                            onClick={handleSubmit}
                                type="submit"
                                className="absolute right-2 bg-[#FEBA12] hover:bg-[#fab200] font-semibold rounded-full text-[#262626] text-sm px-5 lg:px-[64px] py-2 text-center "
                            >
                                Search
                            </button>
                        </div>
                    </form>
                </div>
               {Object.keys(verificationDetails).length > 0 && 
              <>
               <h1 className="text-white text-[25px] lg:text-[40px] font-semibold leading-[51.20px] my-5 lg:my-[36px]">Verification Details</h1>
                
                <Table  data={verificationDetails}/>
              </>}

            </div>

            <GetInTouch />
            <Affiliates />
        </div>

    )
}
