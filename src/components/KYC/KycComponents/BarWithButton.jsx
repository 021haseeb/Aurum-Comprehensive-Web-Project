import React from 'react'
import LoginAndSign from '../../button/LoginAndSign'
import tick from '../../../assets/tick.svg';

function BarWithButton() {
    return (
        <div className="">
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
    )
}

export default BarWithButton