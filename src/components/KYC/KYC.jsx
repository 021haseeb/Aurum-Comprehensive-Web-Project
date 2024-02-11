import React from 'react'
import AccountCreated from './AccountCreated';
// import SelectCountry from './SelectCountry';
import Residence from './Residence';
// import EnterPh from './EnterPh';
import PersonlInformation from './PersonlInformation';
import Identity from './Identity';
import UploadPassport from './UploadPassport';
import UploadIDCard from './UploadIDCard';
import Recogniton from './Recogniton';
import FaceRecogniationUpload from './FaceRecogniationUpload';
import ProofAddress from './ProofAddress';
// import ProofAddressDoc from './ProofAddressDoc';
// import WealthDeclaration from './WealthDeclaration';
import UnderReview from './UnderReview';
import DefaultLayout from '../../layout/DefaultLayout';

function KYC() {

    const [formStep, setFormStep] = React.useState(0);
    const NextFormStep = () => {
        setFormStep(cur => cur + 1)
    }
    const PrevFormStep = () => {
        setFormStep(cur => cur - 1)
    }

    const renderButton = () => {
        if (formStep > 8) {
            return undefined
        } else {
            return (
                <div className='flex justify-between w-full gap-10'>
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
            )
        }
    }


    return (
        <DefaultLayout>
            <section className="">
                <div className="flex justify-center items-center ">
                    <div className="rounded-lg shadow bg-[#1B1B1B]  ">
                        <div className="p-5">
                            <div className='flex-col flex justify-center items-center'>
                                {formStep === 0 && <AccountCreated />}
                                {/* {formStep === 1 && <SelectCountry />} */}
                                {formStep === 1 && <Residence />}
                                {/* {formStep === 2 && <EnterPh />} */}
                                {formStep === 2 && <PersonlInformation />}
                                {formStep === 3 && <Identity />}
                                {formStep === 4 && <UploadPassport />}
                                {formStep === 5 && <UploadIDCard />}
                                {formStep === 6 && <Recogniton />}
                                {formStep === 7 && <FaceRecogniationUpload />}
                                {formStep === 8 && <ProofAddress />}
                                {/* {formStep === 8 && <ProofAddressDoc />} */}
                                {/* {formStep === 12 && <WealthDeclaration />} */}
                                {formStep === 9 && <UnderReview />}
                                <div className='flex justify-between w-full gap-10 md:px-6'>

                                    {renderButton()}
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>



        </DefaultLayout >
    );
}

export default KYC