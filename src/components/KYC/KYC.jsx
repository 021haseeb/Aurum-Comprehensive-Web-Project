import React, { useEffect } from "react";
import AccountCreated from "./AccountCreated";
// import SelectCountry from './SelectCountry';
import Residence from "./Residence";
// import EnterPh from './EnterPh';
import PersonlInformation from "./PersonlInformation";
import Identity from "./Identity";
import UploadPassport from "./UploadPassport";
import UploadIDCard from "./UploadIDCard";
import Recogniton from "./Recogniton";
import FaceRecogniationUpload from "./FaceRecogniationUpload";
import ProofAddress from "./ProofAddress";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { createKyc, reset } from "../../features/kyc/kycSlice";
import UnderReview from "./UnderReview";
import DefaultLayout from "../../layout/DefaultLayout";

function KYC() {
  const dispatch = useDispatch();
  const { kyc, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.kyc
  );
  const [kycDetails, setKycDetails] = React.useState({
    userId: "",
    countryOfResidence: "",
    nationality: "",
    fullName: "",
    phoneNumber: "",
    dateOfBirth: "",
    passport: "",
    CNICBack: "",
    CNICFront: "",
    facialRecognition: "",
    residentialAddress: "",
    city: "",
    zipCode: "",
    countryOrRegion: "",
    document: "",
    documImage: "",
  });
  const [formStep, setFormStep] = React.useState(0);
  const NextFormStep = () => {
    if (formStep === 8) {
      submitKYC();
    } else {
      setFormStep((cur) => cur + 1);
    }
  };
  const submitKYC = () => {
    var data = {
      ...kycDetails,
      CNIC: [kycDetails.CNICFront, kycDetails.CNICBack],
      documentImage: [kycDetails.documImage],
      userId:JSON.parse(localStorage.getItem('user'))?._id
    };

    dispatch(createKyc(data));
  };
  const PrevFormStep = () => {
    setFormStep((cur) => cur - 1);
  };
  const renderButton = () => {
    if (formStep > 8) {
      return undefined;
    } else {
      return (
        <div className="flex justify-between w-full gap-10">
          {formStep >= 1 && (
            <button
              onClick={PrevFormStep}
              type="button"
              className="w-full  font-semibold capitalize  border-2 border-[#262626] text-[#262626] hover:text-[#FEBA12]  rounded-lg text-sm px-5 py-2 text-center hover:scale-105 duration-300 "
            >
              Prev
            </button>
          )}
          <button
            onClick={NextFormStep}
            type="button"
            className="w-full  font-semibold capitalize text-[#262626] bg-[#FEBA12]  rounded-lg text-sm px-5 py-2 text-center hover:scale-105 duration-300 "
          >
            Continue
          </button>
        </div>
      );
    }
  };
  useEffect(() => {
    if (isError) {
      toast.error(message);
      dispatch(reset());
    }

    if (isSuccess && kyc.message) {
        toast.success(kyc.message)
      setFormStep((cur) => cur + 1);
      dispatch(reset());

    }
  }, [kyc, isLoading, isError, isSuccess, message, dispatch]);

  return (
    <DefaultLayout>
      <section className="">
        <div className="flex justify-center items-center ">
          <div className="rounded-lg shadow bg-[#1B1B1B]  ">
            <div className="p-5">
              <div className="flex-col flex justify-center items-center">
                {formStep === 0 && <AccountCreated />}
                {/* {formStep === 1 && <SelectCountry />} */}
                {formStep === 1 && (
                  <Residence
                    kycDetails={kycDetails}
                    setKycDetails={setKycDetails}
                  />
                )}
                {/* {formStep === 2 && <EnterPh />} */}
                {formStep === 2 && (
                  <PersonlInformation
                    kycDetails={kycDetails}
                    setKycDetails={setKycDetails}
                  />
                )}
                {formStep === 3 && <Identity />}
                {formStep === 4 && (
                  <UploadPassport
                    kycDetails={kycDetails}
                    setKycDetails={setKycDetails}
                  />
                )}
                {formStep === 5 && (
                  <UploadIDCard
                    kycDetails={kycDetails}
                    setKycDetails={setKycDetails}
                  />
                )}
                {formStep === 6 && <Recogniton />}
                {formStep === 7 && (
                  <FaceRecogniationUpload
                    kycDetails={kycDetails}
                    setKycDetails={setKycDetails}
                  />
                )}
                {formStep === 8 && (
                  <ProofAddress
                    kycDetails={kycDetails}
                    setKycDetails={setKycDetails}
                  />
                )}
                {/* {formStep === 8 && <ProofAddressDoc />} */}
                {/* {formStep === 12 && <WealthDeclaration />} */}
                {formStep === 9 && <UnderReview />}
                <div className="flex justify-between w-full gap-10 md:px-6">
                  {renderButton()}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </DefaultLayout>
  );
}

export default KYC;
