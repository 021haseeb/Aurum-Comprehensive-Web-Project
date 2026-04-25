/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import ReactFlagsSelect from "react-flags-select";
import HeadingDesc from './KycComponents/HeadingDesc';
import BarWithButton from "./KycComponents/BarWithButton";

function SelectCountry() {
  const [selected, setSelected] = useState("");

  return (
    <section className="">
      <div className="flex justify-center items-center">
        <div className="rounded-lg   w-[550px] ">
        <div className="px-5 py-2">
            <div className="">
              <HeadingDesc
                heading="Select Country of Residence"
                desc="Please ensure your country of residence matches your valid ID. Your
                privileges could change based on the selection. Learn more in the"
                spanText="Verification Center."
              />

              <div className="my-8 mb-[5rem]">
                <ReactFlagsSelect
                  selected={selected}
                  onSelect={(code) => setSelected(code)}
                  searchable
                  searchPlaceholder="Select country of Residence"
                  className="menu-flags"
                />
              </div>

              {/* <BarWithButton /> */}
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}

export default SelectCountry;
