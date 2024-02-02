import React from 'react'
import AccountCreated from './AccountCreated';
import SelectCountry from './SelectCountry';
import Residence from './Residence';
import EnterPh from './EnterPh';
import PersonlInformation from './PersonlInformation';
import Identity from './Identity';
import UploadPassport from './UploadPassport';
import UploadIDCard from './UploadIDCard';
import Recogniton from './Recogniton';
import FaceRecogniationUpload from './FaceRecogniationUpload';
import ProofAddress from './ProofAddress';
import ProofAddressDoc from './ProofAddressDoc';
import WealthDeclaration from './WealthDeclaration';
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

    return (
        <DefaultLayout>
            <div className=' flex-col flex justify-center items-center '>
                {formStep === 0 && <AccountCreated />}
                {formStep === 1 && <SelectCountry />}
                {formStep === 2 && <Residence />}
                {formStep === 3 && <EnterPh />}
                {formStep === 4 && <PersonlInformation />}
                {formStep === 5 && <Identity />}
                {formStep === 6 && <UploadPassport />}
                {formStep === 7 && <UploadIDCard />}
                {formStep === 8 && <Recogniton />}
                {formStep === 9 && <FaceRecogniationUpload />}
                {formStep === 10 && <ProofAddress />}
                {formStep === 11 && <ProofAddressDoc />}
                {formStep === 12 && <WealthDeclaration />}
                {formStep === 13 && <UnderReview />}

                <div className='flex justify-between gap-36 sticky'>
                    <button
                        onClick={PrevFormStep}
                        type="button"
                        className="font-semibold capitalize  text-[#FEBA12] underline text-sm px-5 py-2 text-center  ">
                        Prev
                    </button>
                    <button
                        onClick={NextFormStep}
                        type="button"
                        className="font-semibold capitalize text-[#FEBA12] underline rounded-lg text-sm px-5 py-2 text-center  ">
                        Next
                    </button>
                </div>
            </div>
        </DefaultLayout>
    );
}

export default KYC