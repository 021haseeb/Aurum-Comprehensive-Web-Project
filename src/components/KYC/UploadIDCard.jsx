import React from "react";
import Requriment from "./KycComponents/Requriment";
import HeadingDesc from "./KycComponents/HeadingDesc";
import FrontSideID from "./UploadIDCard/FrontSideID";
import BackSideID from "./UploadIDCard/BackSideID";

function UploadIDCard({ kycDetails, setKycDetails }) {
  return (
    <section className="">
      <div className="flex justify-center items-center">
        <div className="rounded-lg  md:w-[550px] ">
          <div className="px-5 py-2">
            <div className="">
              <HeadingDesc
                heading="Identity Verification"
                desc="Upload your passport information page"
              />
              <div className="flex flex-col md:flex md:flex-row justify-center items-center mb-5 md:my-1">
                <FrontSideID
                  kycDetails={kycDetails}
                  setKycDetails={setKycDetails}
                />
                <hr className="w-48 h-1  rounded  md:rotate-90" />
                <BackSideID
                  kycDetails={kycDetails}
                  setKycDetails={setKycDetails}
                />
              </div>

              <div className="mb-7">
                <h1 className="text-base leading-8 tracking-tight  text-white">
                  Ensure that the document meet all the standard below:
                </h1>
                <Requriment text="Readable, clear and well-lit." />
                <Requriment text="Not reflective, not blurry." />
                <Requriment text="No black and white images, not edited.." />
                <Requriment text="Place documents against a solid-colored background." />
              </div>
              {/* <LoginAndSign Text="Continue" /> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UploadIDCard;
