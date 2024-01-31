import React from 'react'
import AccountCreated from './AccountCreated';
import SelectCountry from './SelectCountry';
import Residence from './Residence';
import EnterPh from './EnterPh';
import PersonlInformation from './PersonlInformation';
import Identity from './Identity';

function KYC() {
    const [formStep, setFormStep] = React.useState(0);
    const NextFormStep = () => {
        setFormStep(cur => cur + 1)
    }
    const PrevFormStep = () => {
        setFormStep(cur => cur - 1)
    }

    return (
        <div className=' flex-col flex justify-center items-center '>
            {formStep === 0 && <AccountCreated />}
            {formStep === 1 && <SelectCountry />}
            {formStep === 2 && <Residence />}
            {formStep === 3 && <EnterPh />}
            {formStep === 4 && <PersonlInformation />}
            {formStep === 5 && <Identity />}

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

    );
}

export default KYC