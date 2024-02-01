import React, { useState } from "react";
import LoginAndSign from '../button/LoginAndSign';
import tick from '../../assets/tick.svg';
import ReactFlagsSelect from "react-flags-select";
import HeadingDesc from './KycComponents/HeadingDesc';
import BarWithButton from "./KycComponents/BarWithButton";

function SelectCountry() {
  const [selected, setSelected] = useState("");

  return (
    <section className="">
      <div className="flex justify-center items-center my-10">
        <div className="rounded-lg shadow bg-[#1B1B1B] w-[550px]   h-[40rem]">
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
              
              <BarWithButton />
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}

export default SelectCountry;
