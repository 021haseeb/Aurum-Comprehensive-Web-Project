import React from "react";
import { Link } from "react-router-dom";
import confirmtick from '../../assets/ConfirmProduct.svg'
import LoginAndSign from "../button/LoginAndSign";

function popUpSubscription() {
    // const location = useLocation();
    return (
        <div className="border flex items-center justify-center mx-auto lg:mx-0">
            <div className="p-2 md:p-2 rounded ">
                <div className="flex flex-col items-center space-y-2  p-4 md:p-10">
                    {/* Tick SVG for order confirmation */}
                    <img src={confirmtick} alt="" className="lg:w-[80px] lg:h-[80px] w-[50px] h-[50px]" />

                    <p className="text-white text-2xl  lg:text-[40px] font-medium leading-normal lg:leading-[51.20px]">
                        subscription Pop-up
                    </p>
                    <div className="text-center"><span className="text-white text-xl font-bold  leading-relaxed">Your Order No. </span><span className="text-yellow-400 text-xl font-bold  leading-relaxed">QRT23456789703</span></div>
                    <p className=" lg:w-[593.53px] text-white  text-xl font-semibold leading-relaxed">
                        If you have questions about your order, you can email us at{" "}
                        <a href="mailto:info@aurum.com" className="text-yellow-400 text-xl font-bold leading-relaxed">
                            info@aurum.com
                        </a>{" "}
                        or call us at <a href="tel:1231231234" className="text-yellow-400 text-xl font-bold leading-relaxed">123-123-1234</a>.
                    </p>

                    <div className=" pt-2 lg:pt-5">
                        <Link to="/Trade">
                            <LoginAndSign Text="Continue shopping" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default popUpSubscription