import LoginAndSign from '../button/LoginAndSign';
import personal from '../../assets/personal.png';
import ID from '../../assets/ID.png';
import Facial from '../../assets/Facial.png';
import Review from '../../assets/Review.png';
import React, { useState } from "react";
import ReactFlagsSelect from "react-flags-select";
import Requriment from './KycComponents/Requriment';
import HeadingDesc from './KycComponents/HeadingDesc';

function Residence() {
  const [selected, setSelected] = useState("");
  return (
    <section className="">
      <div className="flex justify-center items-center my-10">
        <div className="rounded-lg shadow bg-[#1B1B1B] w-[550px]   h-[40rem]">
          <div className="p-10 space-y-2 md:space-y-2 sm:p-8">
            <div className="px-10 my-10">
              <HeadingDesc
                heading="Country of Residence"
                desc=" Please ensure your country of residence matches your valid ID. Your
                privileges could changes based on the selection."
              />
              
              <div className="my-8 mb-10">
                <ReactFlagsSelect
                  selected={selected}
                  onSelect={(code) => setSelected(code)}
                  searchable
                  searchPlaceholder="Search Countries"
                />
              </div>

              <div className='my-10'>
                <h1 className="text-base font-semibold leading-8 tracking-tight md:text-lg text-white">Requirements</h1>
                <Requriment image={personal} text="Personal Information" />
                <Requriment image={ID} text="Government-issued ID" />
                <Requriment image={Facial} text="Facial recognition" />
                <Requriment image={Review} text="Review time: 10 days" />

              </div>

              <LoginAndSign Text="Continue" />
            </div>
          </div>
        </div>
      </div>
    </section >
  )
}

export default Residence