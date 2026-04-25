/* eslint-disable no-unused-vars */
import personal from '../../assets/personal.png';
import ID from '../../assets/ID.png';
import Facial from '../../assets/Facial.png';
import Review from '../../assets/Review.png';
import React, { useState } from "react";
import ReactFlagsSelect from "react-flags-select";
import Requriment from './KycComponents/Requriment';
import HeadingDesc from './KycComponents/HeadingDesc';

function Residence({ kycDetails, setKycDetails }) {
  const [selected, setSelected] = useState(kycDetails.countryOfResidence);
  const handleResidence = (code) => {
    setSelected(code)
    setKycDetails((prevState) => ({
      ...prevState,
      countryOfResidence: code,
    }));
  }
  console.log(kycDetails)
  return (
    <section className="">
      <div className="flex justify-center items-center">
        <div className="rounded-lg md:w-[550px] ">
          <div className="px-5 py-2">
            <div className="">
              <HeadingDesc
                heading="Country of Residence"
                desc=" Please ensure your country of residence matches your valid ID. Your
                privileges could changes based on the selection."
              />

              <div className="my-5 border border-[#262626] rounded-md">
                <ReactFlagsSelect
                  selected={selected}
                  onSelect={(code) => handleResidence(code)}
                  searchable
                  searchPlaceholder="Search Countries"
                />
              </div>

              <div className='my-5'>
                <h1 className="text-base font-semibold leading-8 tracking-tight md:text-lg text-white">Requirements</h1>
                <Requriment image={personal} text="Personal Information" />
                <Requriment image={ID} text="Government-issued ID" />
                <Requriment image={Facial} text="Facial recognition" />
                <Requriment image={Review} text="Review time: 10 days" />

              </div>

              {/* <LoginAndSign Text="Continue" /> */}
            </div>
          </div>
        </div>
      </div>
    </section >
  )
}

export default Residence