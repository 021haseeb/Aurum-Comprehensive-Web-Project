import React from 'react';
import { Link } from 'react-router-dom';

export default function CardPlayerPrice({ Heading, Status, PlayerImg, price, ProductId, label, bannerGradient, bannercolor, cardBgColor = 'white', PricetextColor, children }) {
    const isWhiteBg = cardBgColor === 'white';
    const cardStyle = {
        backgroundColor: cardBgColor,
    };

    return (
        <Link to={`/SingleProductPage/${ProductId}`}>
            <div className={`mr-auto p-4 hover:cursor-pointer  hover:shadow-amber-400 relative w-[310px] flex flex-col items-center justify-center rounded-xl overflow-hidden shadow-md`} style={cardStyle}>
                <div className="relative">
                    <img src={PlayerImg} alt="card-image" className="h-[228px] w-[307px] object-cover rounded-lg  shadow-2xl" />
                    {children}
                </div>

                <div className="py-3">
                    <h5  data-tooltip-target="tooltip-default" className={` mb-2 text-lg capitalize font-semiboldbold text-start overflow-hidden ${isWhiteBg ? 'text-black' : 'text-white'} line-clamp-2 hover:text-[13px] h-[3.8rem]`}>{Heading}</h5>
                    {/* <div id="tooltip-default" role="tooltip" className="absolute z-10 invisible inline-block px-3 py-2 text-sm font-medium text-white transition-opacity duration-300 bg-gray-100 rounded-lg shadow-sm opacity-0 tooltip ">
                        Tooltip content
                        <div className="tooltip-arrow" data-popper-arrow></div>
                    </div> */}
                    <div className="flex justify-between items-center">
                        <p className={`rounded-full text-black text-center text-sm font-semibold px-2 bg-[#FEBA12]`}>{Status}</p>
                        {price && (
                            <p className={`text-xl text-white font-semibold leading-relaxed ${PricetextColor}`}>{price}</p>
                        )}
                    </div>
                </div>

                <div className="pt-0 w-full" key={ProductId}>
                    <Link to={`/SingleProductPage/${ProductId}`}>
                        <button className={`w-full hover:scale-105 duration-200 flex justify-center items-center gap-10 rounded-lg 
                        border-2 border-[#FEBA12] px-6 py-3 text-center text-lg text-white font-semibold
                         capitalize  hover:bg-[#FEBA12] hover:text-black transition-all`} type="button">
                            View Products
                        </button>
                    </Link>
                </div>
            </div>
        </Link>
    );
}
