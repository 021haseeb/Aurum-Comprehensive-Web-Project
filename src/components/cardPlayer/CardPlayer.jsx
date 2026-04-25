/* eslint-disable no-unused-vars */
import React from 'react'

import { Link } from 'react-router-dom';

function CardPlayer({ Heading, Sales, PlayerImg }) {
    return (
        <Link to="/Marketplace">
            <div className="cursor-pointer flex w-[340px] flex-col items-center justify-center rounded-xl bg-white shadow-md">
                <img src={PlayerImg} alt="cardimage" className="first-letter: mt-5 flex h-[240px] w-[307px] justify-center rounded-xl border-4 shadow-2xl" />
                <div className="px-6 py-2">
                    <h5 className="mb-2 text-lg capitalize font-semibold text-[#262626]">{Heading}</h5>
                    <p className="text-xl h-[1rem]  font-semibold leading-relaxed text-[#686868]">{Sales}</p>
                </div>
                <div className="p-6 pt-0 w-full">
                    <button className="w-full flex justify-center items-center gap-10 rounded-lg bg-[#FEBA12] 
                px-6 py-3 text-center  text-lg font-bold capitalize
                 text-[#262626] shadow-md transition-all hover:shadow-lg
                  hover:shadow-gray-900/20 focus:opacity-[0.85] 
                  hover:scale-105 duration-200 focus:shadow-none active:opacity-[0.85] 
                  active:shadow-none disabled:pointer-events-none disabled:opacity-50 
                  disabled:shadow-none" type="button">View Products
                        {/* <img src={CartBag} alt=""  /> */}
                    </button>
                </div>
            </div>
        </Link>

    )
}

export default CardPlayer

