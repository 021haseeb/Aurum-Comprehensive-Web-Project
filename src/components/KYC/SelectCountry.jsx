import React, { useState } from "react";
import LoginAndSign from '../button/LoginAndSign';
import tick from '../../assets/tick.svg';
import ReactFlagsSelect from "react-flags-select";
import HeadingDesc from './KycComponents/HeadingDesc';

function SelectCountry() {
  const [selected, setSelected] = useState("");

  return (
    <section className="">
      <div className="flex justify-center items-center my-10">
        <div className="rounded-lg shadow bg-[#1B1B1B] w-[550px]  h-[39rem]">
          <div className="p-10 space-y-2 md:space-y-2 sm:p-8">
            <div className="px-10 my-10">
              <HeadingDesc
                heading="Select Country of Residence"
                desc="Please ensure your country of residence matches your valid ID. Your
                privileges could change based on the selection. Learn more in the"
                spanText="Verification Center."
              />

              <div className="my-10 mb-[13rem]">
                <ReactFlagsSelect
                  selected={selected}
                  onSelect={(code) => setSelected(code)}
                  searchable
                  searchPlaceholder="Select country of Residence"
                  className="menu-flags"
                />
              </div>
              <div className="flex justify-center items-center gap-5">
                <div className="w-[50%] rounded-full h-1.5 bg-gray-700">
                  <div className="bg-yellow-500 h-1.5 rounded-full " style={{ width: '45%' }}></div>
                </div>
                <div className="w-[50%]">
                  <LoginAndSign Text="Continue" />
                </div>
              </div>
              <div className="flex items-start gap-3 mt-3">
                <img src={tick} alt="" className="w-4 h-4 rounded-full mt-2" />
                <p className="text-xs text-[#797979]">
                  This information is used for personal verification only, and is kept
                  private and confidential by Aurum.
                </p>
              </div>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}

export default SelectCountry;
