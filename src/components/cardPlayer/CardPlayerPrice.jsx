import React from 'react';
import CartBag from "../../assets/CartBag.svg";
import { Link } from 'react-router-dom';

export default function CardPlayerPrice({ Heading, Sales, PlayerImg, price, label, bannerGradient, bannercolor, cardBgColor = 'white', PricetextColor, children }) {
    const isWhiteBg = cardBgColor === 'white';
    const cardStyle = {
        backgroundColor: cardBgColor,
    };

    return (
          <Link to='/SingleProductPage'>
           <div className={`mx-auto  hover:cursor-pointer hover:border hover:border-[#FEBA12] relative w-[310px] flex flex-col items-center justify-center rounded-xl overflow-hidden shadow-md p-2`} style={cardStyle}>
            <div className="relative">
                <img src={PlayerImg} alt="card-test" className="h-[228px] w-[307px] object-cover rounded-lg border-4 shadow-2xl" />
                {children}
                
            </div>

            <div className="p-6">
                <h5 className={`mb-2 text-2xl font-bold text-start ${isWhiteBg ? 'text-black' : 'text-white'}`}>{Heading}</h5>
                <div className="flex justify-between">
                    <p className={`text-xl font-semibold leading-relaxed text-[#686868]`}>{Sales}</p>
                    {price && (
                        <p className={`text-xl text-white font-semibold leading-relaxed ${PricetextColor}`}>${price}</p>
                    )}
                </div>
            </div>
            <div className="p-6 pt-0 w-full">
                <button className={`w-full flex justify-center items-center gap-10 rounded-lg bg-[#FEBA12] px-6 py-3 text-center text-lg font-bold uppercase text-black shadow-md transition-all hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none`} type="button">
                    Add to cart
                    <img src={CartBag} alt="" />
                </button>
            </div>
        </div>
          </Link>
    );
}
